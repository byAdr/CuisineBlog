import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ColzottoCta } from "@/components/ColzottoCta";
import { JsonLd } from "@/components/JsonLd";
import { RecipeCard } from "@/components/RecipeCard";
import { RichText } from "@/components/RichText";
import { ShareButtons } from "@/components/ShareButtons";
import { recipes } from "@/data/recipes";
import { categoriesOf, formatMinutes, getRecipe, relatedRecipes } from "@/lib/content";
import { recipeLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { abs, asset } from "@/lib/site";
import { wrap } from "@/lib/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => recipes.map((recipe) => ({ slug: recipe.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return {};
  return buildMetadata({
    title: recipe.seoTitle,
    description: recipe.description,
    path: `/recettes/${recipe.slug}`,
    image: `/images/recipes/${recipe.slug}.jpg`,
    imageAlt: recipe.imageAlt,
    type: "article",
    publishedTime: recipe.publishedAt,
  });
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  const path = `/recettes/${recipe.slug}`;
  const facts = [
    { label: "Préparation", value: formatMinutes(recipe.prep) },
    { label: "Cuisson", value: formatMinutes(recipe.cook) },
    ...(recipe.rest ? [{ label: "Repos", value: formatMinutes(recipe.rest) }] : []),
    { label: "Portions", value: String(recipe.servings) },
    { label: "Difficulté", value: recipe.difficulty },
  ];
  const related = relatedRecipes(recipe);

  return (
    <>
      <JsonLd data={recipeLd(recipe)} />
      <article className={`${wrap} py-10 sm:py-14`}>
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Recettes", path: "/recettes" },
            { name: recipe.title, path },
          ]}
        />
        <header className="mt-6 max-w-3xl">
          <p className="inline-flex rounded-full border border-terre-fonce/50 px-3 py-1 text-sm font-medium text-terre-fonce">
            {recipe.origin === "creation" ? "Création originale" : "Recette classique"}
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl">{recipe.title}</h1>
          <div className="mt-5 space-y-4 text-lg">
            {recipe.intro.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </header>

        <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-sm bg-sable">
          <Image
            src={asset(`/images/recipes/${recipe.slug}.webp`)}
            alt={recipe.imageAlt}
            fill
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-sable sm:grid-cols-4 lg:flex lg:[&>div]:flex-1">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-creme px-5 py-4">
              <dt className="text-sm text-encre/75">{fact.label}</dt>
              <dd className="font-display text-xl text-foret">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-12 lg:grid-cols-[22rem_1fr]">
          <aside aria-labelledby="ingredients" className="self-start rounded-sm bg-creme p-6 lg:sticky lg:top-24">
            <h2 id="ingredients" className="text-2xl">
              Ingrédients
            </h2>
            <p className="mt-1 text-sm text-encre/75">Pour {recipe.servings} portions</p>
            <ul className="mt-4 space-y-2.5">
              {recipe.ingredients.map((item) => (
                <li key={item} className="border-b border-sable pb-2.5 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <section aria-labelledby="preparation">
              <h2 id="preparation" className="text-3xl">
                Préparation
              </h2>
              <ol className="mt-6 space-y-6">
                {recipe.steps.map((step, index) => (
                  <li key={step} id={`etape-${index + 1}`} className="grid grid-cols-[2.5rem_1fr] gap-4 scroll-mt-24">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-foret font-display text-lg text-ivoire">
                      {index + 1}
                    </span>
                    <p className="pt-1.5">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="conseils" className="mt-12">
              <h2 id="conseils" className="text-3xl">
                Conseils de réalisation
              </h2>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-terre">
                {recipe.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="variantes" className="mt-12">
              <h2 id="variantes" className="text-3xl">
                Variantes
              </h2>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-terre">
                {recipe.variants.map((variant) => (
                  <li key={variant}>{variant}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {recipe.source && <ColzottoCta />}

        <div className="mt-12 grid gap-10 border-t border-foret/25 pt-8 md:grid-cols-2">
          <ShareButtons url={abs(path)} title={recipe.title} />
          <div>
            <h2 className="text-xl">Catégories</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {categoriesOf(recipe).map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-flex rounded-full bg-creme px-4 py-2 text-sm font-medium transition-colors hover:bg-sable"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 max-w-3xl text-sm text-encre/75">
          Recette éditoriale : les proportions et les temps suivent des techniques classiques et sont à ajuster selon votre four, vos
          produits et votre matériel.
        </p>

        <section aria-labelledby="similaires" className="mt-16">
          <h2 id="similaires" className="text-3xl">
            Recettes similaires
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <RecipeCard key={item.slug} recipe={item} />
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
