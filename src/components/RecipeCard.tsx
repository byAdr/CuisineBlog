import { asset } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "@/data/types";
import { formatMinutes, totalTime } from "@/lib/content";

export function RecipeCard({ recipe, priority = false, featured = false }: { recipe: Recipe; priority?: boolean; featured?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-sable">
        <Image
          src={asset(`/images/recipes/${recipe.slug}.webp`)}
          alt={recipe.imageAlt}
          fill
          priority={priority}
          sizes={featured ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className={`mt-4 ${featured ? "text-3xl" : "text-xl"}`}>
        <Link href={`/recettes/${recipe.slug}`} className="after:absolute after:inset-0">
          {recipe.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-encre/80">{recipe.description}</p>
      <p className="mt-3 flex items-center gap-5 text-sm font-medium text-foret">
        <span className="inline-flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" strokeLinecap="round" />
          </svg>
          {formatMinutes(totalTime(recipe))}
        </span>
        <span>{recipe.difficulty}</span>
        <span>{recipe.servings} portions</span>
      </p>
    </article>
  );
}
