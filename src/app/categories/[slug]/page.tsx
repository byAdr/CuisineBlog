import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeCard } from "@/components/RecipeCard";
import { categories } from "@/data/categories";
import { getCategory, recipesInCategory } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => categories.map((category) => ({ slug: category.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildMetadata({
    title: `${category.name} : recettes et idées | Sillon`,
    description: category.description,
    path: `/categories/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const list = recipesInCategory(category.slug);

  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs
        items={[
          { name: "Accueil", path: "/" },
          { name: "Catégories", path: "/categories" },
          { name: category.name, path: `/categories/${category.slug}` },
        ]}
      />
      <h1 className="mt-6 text-4xl sm:text-5xl">{category.name}</h1>
      <p className="mt-4 max-w-2xl text-lg">{category.intro}</p>
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((recipe, index) => (
          <RecipeCard key={recipe.slug} recipe={recipe} priority={index < 3} />
        ))}
      </div>
    </div>
  );
}
