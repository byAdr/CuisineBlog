import type { Article, Recipe } from "@/data/types";
import { categoriesOf, isoDuration, totalTime } from "./content";
import { SITE, abs } from "./site";

const publisher = { "@type": "Organization", name: SITE.name, url: SITE.url };

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: abs("/logo.png"),
  description: SITE.description,
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  inLanguage: "fr-FR",
  publisher,
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

export function recipeLd(recipe: Recipe) {
  const url = abs(`/recettes/${recipe.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    image: [abs(`/images/recipes/${recipe.slug}.jpg`)],
    author: publisher,
    publisher,
    datePublished: recipe.publishedAt,
    prepTime: isoDuration(recipe.prep),
    cookTime: isoDuration(recipe.cook),
    totalTime: isoDuration(totalTime(recipe)),
    recipeYield: `${recipe.servings} portions`,
    recipeCategory: categoriesOf(recipe)[0]?.name,
    recipeCuisine: recipe.cuisine,
    keywords: recipe.keywords.join(", "),
    inLanguage: "fr-FR",
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((text, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text,
      url: `${url}#etape-${index + 1}`,
    })),
    mainEntityOfPage: url,
  };
}

export const articleLd = (article: Article) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description: article.description,
  image: [abs(`/images/articles/${article.slug}.jpg`)],
  author: publisher,
  publisher: { ...publisher, logo: { "@type": "ImageObject", url: abs("/logo.png") } },
  datePublished: article.publishedAt,
  dateModified: article.publishedAt,
  inLanguage: "fr-FR",
  mainEntityOfPage: abs(`/articles/${article.slug}`),
});
