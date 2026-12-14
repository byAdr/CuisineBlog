import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "cuisine-francaise",
    name: "Cuisine française",
    description: "Gratin, quiche, poulet rôti : les classiques du répertoire, cuisinés sans détour.",
    intro:
      "Le répertoire français tient à quelques gestes précis et à de bons produits. Ces recettes reprennent les grands classiques de la table familiale, avec les repères utiles pour les réussir.",
  },
  {
    slug: "vegetarien",
    name: "Végétarien",
    description: "Des plats complets sans viande ni poisson, pensés autour des légumes et des céréales.",
    intro:
      "Des recettes sans viande ni poisson qui ne manquent ni de goût ni de consistance. Elles s'appuient sur les légumes de saison, les céréales et les légumineuses.",
  },
  {
    slug: "creations-modernes",
    name: "Créations modernes",
    description: "Des idées nouvelles, clairement signalées comme telles, qui revisitent des techniques connues.",
    intro:
      "Ici, on revisite. Chaque création est présentée pour ce qu'elle est : une idée contemporaine, avec son origine indiquée, et non une tradition.",
  },
  {
    slug: "produits-de-la-terre",
    name: "Produits de la terre",
    description: "Céréales, légumineuses et légumes-racines : des recettes qui partent du champ.",
    intro:
      "Blé, colza, lentilles, pommes de terre, betteraves : ces recettes partent des productions agricoles et cherchent à les cuisiner autrement.",
  },
  {
    slug: "desserts",
    name: "Douceurs",
    description: "Des desserts de saison, simples à préparer et généreux.",
    intro: "Des desserts qui suivent le rythme des fruits de saison, sans technique compliquée.",
  },
];
