import Image from "next/image";
import Link from "next/link";
import { ArticleRow } from "@/components/ArticleRow";
import { NewsletterForm } from "@/components/NewsletterForm";
import { RecipeCard } from "@/components/RecipeCard";
import { categories } from "@/data/categories";
import { currentSeason, getArticle, recipesInCategory, seasonLabel, sortedArticles, sortedRecipes } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SITE, asset } from "@/lib/site";
import { btn, link, wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: `${SITE.name} : recettes de saison, cuisine française et créations`,
  description: SITE.description,
  path: "/",
  image: "/images/hero.jpg",
  imageAlt: "Illustration d'une assiette de légumes de saison",
});

export default function HomePage() {
  const season = currentSeason();
  const latest = sortedRecipes.slice(0, 6);
  const seasonal = sortedRecipes.filter((recipe) => recipe.seasons.includes(season)).slice(0, 4);
  const creations = recipesInCategory("creations-modernes");
  const lead = creations.find((recipe) => recipe.origin === "creation") ?? creations[0];
  const others = creations.filter((recipe) => recipe.slug !== lead.slug).slice(0, 2);
  const leadArticle = getArticle("colzotto-des-champs-creation-culinaire");

  return (
    <>
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-foret">
        <Image src={asset("/images/hero.webp")} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-foret/60" />
        <div className={`${wrap} pb-14 pt-32 sm:pb-20`}>
          <h1 className="animate-rise max-w-3xl text-5xl text-ivoire sm:text-6xl lg:text-7xl">
            La cuisine de saison, racontée par ses produits
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-lg text-ivoire/90 [animation-delay:150ms] sm:text-xl">
            Recettes françaises, plats végétariens et créations modernes, avec les gestes utiles pour les réussir.
          </p>
          <Link
            href="/recettes"
            className="animate-rise mt-9 inline-flex rounded-full bg-terre px-7 py-3.5 font-semibold text-ivoire transition-colors [animation-delay:300ms] hover:bg-sable hover:text-foret"
          >
            Découvrir les recettes
          </Link>
        </div>
      </section>

      <section className={`${wrap} pt-20`} aria-labelledby="dernieres">
        <div className="flex items-end justify-between gap-6">
          <h2 id="dernieres" className="text-3xl sm:text-4xl">
            Nos dernières recettes
          </h2>
          <Link href="/recettes" className={`${link} hidden sm:inline`}>
            Toutes les recettes
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((recipe, index) => (
            <div key={recipe.slug} className={index === 0 ? "lg:col-span-2" : ""}>
              <RecipeCard recipe={recipe} featured={index === 0} priority={index === 0} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 bg-creme py-20" aria-labelledby="decouvrir">
        <div className={wrap}>
          <h2 id="decouvrir" className="text-3xl sm:text-4xl">
            À découvrir
          </h2>
          <p className="mt-3 max-w-2xl text-encre/80">
            Des recettes originales, signalées comme telles : on y revisite des techniques connues avec des produits de la terre.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <RecipeCard recipe={lead} featured />
              {leadArticle && (
                <p className="mt-5">
                  <Link href={`/articles/${leadArticle.slug}`} className={link}>
                    Lire l'article sur le concept du colzotto
                  </Link>
                </p>
              )}
            </div>
            <div className="grid gap-10 self-start">
              {others.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} pt-20`} aria-labelledby="saison">
        <h2 id="saison" className="text-3xl sm:text-4xl">
          Recettes {seasonLabel[season]}
        </h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {seasonal.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-24`} aria-labelledby="conseils">
        <div className="flex items-end justify-between gap-6">
          <h2 id="conseils" className="text-3xl sm:text-4xl">
            Nos conseils culinaires
          </h2>
          <Link href="/articles" className={`${link} hidden sm:inline`}>
            Tous les articles
          </Link>
        </div>
        <div className="mt-8 border-b border-foret/25">
          {sortedArticles.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-24`} aria-labelledby="categories">
        <h2 id="categories" className="text-3xl sm:text-4xl">
          Parcourir par catégorie
        </h2>
        <ul className="mt-8 border-b border-foret/25">
          {categories.map((category) => (
            <li key={category.slug} className="border-t border-foret/25">
              <Link
                href={`/categories/${category.slug}`}
                className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <span className="font-display text-3xl text-foret transition-colors group-hover:text-terre-fonce sm:text-4xl">
                  {category.name}
                </span>
                <span className="max-w-md text-encre/80">{category.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24 bg-foret py-16 text-ivoire" aria-labelledby="newsletter">
        <div className={`${wrap} grid gap-8 lg:grid-cols-2 lg:items-center`}>
          <div>
            <h2 id="newsletter" className="text-3xl text-ivoire sm:text-4xl">
              Recevoir les nouvelles recettes
            </h2>
            <p className="mt-4 max-w-md text-ivoire/85">
              Laissez votre adresse pour être prévenu des prochaines recettes et articles.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
