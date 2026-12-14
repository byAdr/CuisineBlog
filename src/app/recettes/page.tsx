import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeCard } from "@/components/RecipeCard";
import { categories } from "@/data/categories";
import { sortedRecipes } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "Toutes les recettes de saison, classiques et créations | Sillon",
  description:
    "Retrouvez toutes nos recettes : plats français, végétariens, créations modernes et desserts de saison, avec ingrédients, étapes et conseils.",
  path: "/recettes",
});

export default function RecipesPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Recettes", path: "/recettes" }]} />
      <h1 className="mt-6 text-4xl sm:text-5xl">Toutes les recettes</h1>
      <p className="mt-4 max-w-2xl text-lg">
        {sortedRecipes.length} recettes classiques et créations, avec leurs ingrédients, leurs étapes et nos conseils de réalisation.
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/categories/${category.slug}`}
              className="inline-flex rounded-full border border-foret/40 px-4 py-2 text-sm font-medium transition-colors hover:bg-foret hover:text-ivoire"
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {sortedRecipes.map((recipe, index) => (
          <RecipeCard key={recipe.slug} recipe={recipe} priority={index < 3} />
        ))}
      </div>
    </div>
  );
}
