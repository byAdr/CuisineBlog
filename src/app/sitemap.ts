import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { recipes } from "@/data/recipes";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = [
    { path: "/", priority: 1 },
    { path: "/recettes", priority: 0.9 },
    { path: "/categories", priority: 0.7 },
    { path: "/articles", priority: 0.8 },
    { path: "/a-propos", priority: 0.4 },
    { path: "/contact", priority: 0.3 },
    { path: "/mentions-legales", priority: 0.2 },
    { path: "/politique-de-confidentialite", priority: 0.2 },
  ].map((item) => ({ url: abs(item.path), lastModified: now, priority: item.priority }));

  return [
    ...fixed,
    ...categories.map((item) => ({ url: abs(`/categories/${item.slug}`), lastModified: now, priority: 0.6 })),
    ...recipes.map((item) => ({ url: abs(`/recettes/${item.slug}`), lastModified: new Date(item.publishedAt), priority: 0.9 })),
    ...articles.map((item) => ({ url: abs(`/articles/${item.slug}`), lastModified: new Date(item.publishedAt), priority: 0.8 })),
  ];
}
