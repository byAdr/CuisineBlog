import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { categories } from "@/data/categories";
import { recipesInCategory } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "Catégories culinaires : cuisine française, végétarien, desserts | Sillon",
  description:
    "Parcourez les recettes par catégorie : cuisine française, plats végétariens, créations modernes, produits de la terre et desserts.",
  path: "/categories",
});

export default function CategoriesPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Catégories", path: "/categories" }]} />
      <h1 className="mt-6 text-4xl sm:text-5xl">Catégories culinaires</h1>
      <ul className="mt-10 border-b border-foret/25">
        {categories.map((category) => {
          const count = recipesInCategory(category.slug).length;
          return (
            <li key={category.slug} className="border-t border-foret/25">
              <Link href={`/categories/${category.slug}`} className="group block py-7">
                <span className="font-display text-3xl text-foret transition-colors group-hover:text-terre-fonce sm:text-4xl">
                  {category.name}
                </span>
                <span className="mt-1 block max-w-2xl text-encre/80">{category.description}</span>
                <span className="mt-1 block text-sm font-medium text-terre-fonce">
                  {count} {count > 1 ? "recettes" : "recette"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
