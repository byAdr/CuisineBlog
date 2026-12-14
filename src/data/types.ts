export type Season = "printemps" | "été" | "automne" | "hiver";

export type Recipe = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string[];
  categories: string[];
  seasons: Season[];
  prep: number;
  cook: number;
  rest?: number;
  servings: number;
  difficulty: "Facile" | "Moyen";
  origin: "classique" | "creation";
  cuisine: string;
  ingredients: string[];
  steps: string[];
  tips: string[];
  variants: string[];
  related: string[];
  publishedAt: string;
  keywords: string[];
  imageAlt: string;
  source?: { name: string; url: string; note: string };
};

export type Block =
  | { type: "h2" | "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "cta" };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  kind: string;
  publishedAt: string;
  readingMinutes: number;
  imageAlt: string;
  recipes: string[];
  body: Block[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  intro: string;
};
