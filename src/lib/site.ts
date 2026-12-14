const rawBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const BASE_PATH = rawBase === "/" ? "" : rawBase.replace(/\/$/, "");

export const SITE = {
  name: "Sillon",
  tagline: "Cuisine de saison et produits de la terre",
  description:
    "Sillon est un magazine culinaire francophone : recettes françaises, plats végétariens, créations modernes et conseils autour des produits de saison.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "fr_FR",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@exemple.fr",
  legalEditor: process.env.NEXT_PUBLIC_LEGAL_EDITOR ?? "À compléter : nom ou raison sociale de l'éditeur",
  legalHost: process.env.NEXT_PUBLIC_LEGAL_HOST ?? "GitHub Pages, GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
  newsletterEndpoint: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT ?? "",
  colzottoUrl: "https://colzotto.online/",
  colzottoArticle: "/articles/colzotto-des-champs-creation-culinaire",
};

export const abs = (path: string) => {
  if (path === "/") return `${SITE.url}/`;
  if (path.includes(".")) return `${SITE.url}${path}`;
  return `${SITE.url}${path.replace(/\/$/, "")}/`;
};

export const asset = (path: string) => `${BASE_PATH}${path}`;
