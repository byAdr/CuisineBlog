import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { recipes } from "@/data/recipes";
import type { Article, Category, Recipe, Season } from "@/data/types";

export const sortedRecipes: Recipe[] = [...recipes].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export const sortedArticles: Article[] = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const getRecipe = (slug: string) => recipes.find((recipe) => recipe.slug === slug);
export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);

export const recipesInCategory = (slug: string) => sortedRecipes.filter((recipe) => recipe.categories.includes(slug));

export const categoriesOf = (recipe: Recipe): Category[] =>
  recipe.categories.map(getCategory).filter((category): category is Category => Boolean(category));

export const relatedRecipes = (recipe: Recipe): Recipe[] =>
  recipe.related.map(getRecipe).filter((item): item is Recipe => Boolean(item));

export const recipesOfArticle = (article: Article): Recipe[] =>
  article.recipes.map(getRecipe).filter((item): item is Recipe => Boolean(item));

export const totalTime = (recipe: Recipe) => recipe.prep + recipe.cook + (recipe.rest ?? 0);

export function formatMinutes(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours} h ${String(rest).padStart(2, "0")}` : `${hours} h`;
}

export function isoDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `PT${hours ? `${hours}H` : ""}${rest || !hours ? `${rest}M` : ""}`;
}

export function currentSeason(date = new Date()): Season {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return "printemps";
  if (month >= 6 && month <= 8) return "été";
  if (month >= 9 && month <= 11) return "automne";
  return "hiver";
}

export const seasonLabel: Record<Season, string> = {
  printemps: "de printemps",
  été: "d'été",
  automne: "d'automne",
  hiver: "d'hiver",
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
