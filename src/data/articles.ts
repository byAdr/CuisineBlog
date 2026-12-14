import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "colzotto-des-champs-creation-culinaire",
    title: "Le Colzotto des champs : un risotto revisité avec des produits agricoles",
    seoTitle: "Colzotto des champs : le concept expliqué | Sillon",
    description:
      "Origine, ingrédients et préparation du colzotto des champs, création culinaire fictive du site colzotto.online qui revisite le risotto avec du blé et du colza.",
    excerpt:
      "Un risotto sans riz, à base de blé tendre, d'huile de colza, de betterave et de petits pois : explication d'une création culinaire imaginée par colzotto.online.",
    kind: "Création",
    publishedAt: "2026-12-10",
    readingMinutes: 6,
    imageAlt: "Illustration de grains de blé, de petits pois et de betterave sur fond de paille",
    recipes: ["colzotto-des-champs", "risotto-cremeux-champignons", "salade-de-lentilles-et-legumes"],
    body: [
      {
        type: "p",
        text: "Le colzotto des champs ne figure dans aucun livre de cuisine ancien et ne se transmet dans aucune famille : c'est une création récente, assumée comme telle. Elle est imaginée par le site [colzotto.online](https://colzotto.online/), qui la présente à des fins pédagogiques. Nous la traitons ici comme une idée de cuisine à examiner, pas comme une tradition.",
      },
      { type: "h2", text: "Le principe : un risotto sans riz" },
      {
        type: "p",
        text: "Le nom associe « colza » et « risotto ». Il annonce la méthode : on fait suer un oignon ou une échalote, on enrobe la céréale de matière grasse, on déglace, puis on ajoute le bouillon louche par louche en remuant. Le colzotto applique cette technique à des produits de grande culture : du blé tendre à la place du riz, de l'huile de colza à la place du beurre ou de l'huile d'olive.",
      },
      { type: "h2", text: "Origine et concept" },
      {
        type: "p",
        text: "Le concept vient du site colzotto.online. Son idée : montrer qu'un plat peut mettre en avant des productions agricoles que l'on croise dans les champs sans toujours les retrouver dans l'assiette sous cette forme. Il s'agit d'un projet fictif à vocation pédagogique, sans label ni histoire ancienne, et nous ne le présentons pas autrement.",
      },
      { type: "h2", text: "Les quatre ingrédients" },
      {
        type: "ul",
        items: [
          "Le blé tendre, l'une des principales céréales cultivées en France. En grains précuits, il se cuit en une quinzaine de minutes et garde une belle tenue.",
          "L'huile de colza, pressée à partir des graines de cette plante aux fleurs jaunes. Son goût rappelle la noisette ; elle se révèle surtout crue, en fin de préparation. Notre article sur [l'huile de colza en cuisine](/articles/huile-de-colza-en-cuisine) détaille ses usages.",
          "La betterave, cuite puis mixée, qui colore le plat en rose profond et apporte une douceur terreuse.",
          "Les petits pois, ajoutés en fin de cuisson pour leur fraîcheur sucrée et leur texture.",
        ],
      },
      { type: "h2", text: "Comment il se prépare" },
      {
        type: "p",
        text: "On fait suer une échalote dans l'huile de colza, on nacre le blé, on déglace, puis on mouille progressivement au bouillon de légumes. Les petits pois arrivent à cinq minutes de la fin. Hors du feu, la purée de betterave, un peu de fromage râpé et un trait de vinaigre de cidre lient et réveillent le tout. Les quantités et les temps sont détaillés dans la [recette du colzotto des champs](/recettes/colzotto-des-champs).",
      },
      { type: "h2", text: "Les différences avec un risotto traditionnel" },
      {
        type: "ul",
        items: [
          "La céréale : le blé remplace le riz arborio ou carnaroli. Il libère moins d'amidon, donc moins d'onctuosité naturelle.",
          "La liaison : c'est la purée de betterave et le fromage qui apportent le crémeux, là où un risotto s'appuie sur l'amidon du riz et le beurre.",
          "La matière grasse : l'huile de colza, de préférence crue en finition, remplace le beurre.",
          "Le temps de cuisson : environ 15 minutes pour du blé précuit, contre 18 à 20 minutes pour un risotto classique.",
        ],
      },
      { type: "h2", text: "Pourquoi valoriser les productions agricoles" },
      {
        type: "p",
        text: "Cuisiner le blé, le colza ou la betterave autrement, c'est regarder le paysage agricole comme un garde-manger. Une recette créative ne remplace pas les classiques, mais elle donne l'occasion de goûter des produits proches de nous, et de réfléchir à ce qui se cultive autour de nous. C'est tout l'intérêt d'une idée comme le colzotto : elle donne envie de tester.",
      },
      { type: "cta" },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Si la technique du risotto vous intéresse, lisez notre guide pour [réussir un risotto crémeux](/articles/reussir-un-risotto-cremeux). Les céréales et légumineuses se prêtent aussi à la salade : essayez notre [salade de lentilles et légumes croquants](/recettes/salade-de-lentilles-et-legumes).",
      },
    ],
  },
  {
    slug: "reussir-un-risotto-cremeux",
    title: "Réussir un risotto crémeux : les gestes qui comptent",
    seoTitle: "Réussir un risotto crémeux : conseils et gestes | Sillon",
    description:
      "Choix du riz, bouillon chaud, nacrage, cuisson à la louche et liaison finale : les gestes essentiels pour un risotto crémeux sans crème.",
    excerpt: "Riz, bouillon, nacrage, louche et liaison finale : six repères pour un risotto onctueux.",
    kind: "Technique",
    publishedAt: "2026-12-06",
    readingMinutes: 4,
    imageAlt: "Illustration d'une assiette de risotto crème parsemée de parmesan",
    recipes: ["risotto-cremeux-champignons", "colzotto-des-champs", "veloute-de-potimarron"],
    body: [
      {
        type: "p",
        text: "Le risotto a la réputation d'être capricieux. En réalité, il repose sur quelques gestes simples, qu'il suffit de comprendre une fois pour les reproduire à chaque fois.",
      },
      { type: "h2", text: "Choisir le bon riz" },
      {
        type: "p",
        text: "Les riz arborio et carnaroli sont riches en amidon et tiennent bien la cuisson : ce sont eux qui donnent la texture crémeuse. Un riz long grain classique ne se comportera pas de la même manière. Ne rincez pas le riz : vous perdriez l'amidon de surface.",
      },
      { type: "h2", text: "Garder un bouillon chaud" },
      {
        type: "p",
        text: "Le bouillon doit rester à frémissement dans une casserole voisine. Un liquide froid interrompt la cuisson et allonge le temps nécessaire. Un bouillon peu salé est préférable : il réduit, et on corrige l'assaisonnement à la fin.",
      },
      { type: "h2", text: "Nacrer le riz" },
      {
        type: "p",
        text: "Avant de mouiller, faites chauffer le riz 2 minutes dans la matière grasse en remuant, jusqu'à ce que les grains deviennent translucides sur les bords. Cette étape enrobe le riz et l'aide à cuire de manière plus régulière.",
      },
      { type: "h2", text: "Ajouter le bouillon louche par louche" },
      {
        type: "p",
        text: "Chaque louche doit être presque absorbée avant d'ajouter la suivante. Remuer fréquemment frotte les grains les uns contre les autres et libère l'amidon. Comptez 18 à 20 minutes en tout.",
      },
      { type: "h2", text: "Lier hors du feu" },
      {
        type: "p",
        text: "Retirez la casserole du feu, ajoutez du beurre froid et du fromage râpé, remuez vivement, puis couvrez 2 minutes. Cette liaison finale donne la brillance et le fondant.",
      },
      { type: "h2", text: "Viser la bonne texture" },
      {
        type: "p",
        text: "Un risotto réussi est souple : il s'étale doucement dans l'assiette et les grains restent légèrement fermes au centre. S'il est trop serré, ajoutez une louche de bouillon. Mettez ces repères en pratique avec notre [risotto crémeux aux champignons](/recettes/risotto-cremeux-champignons). La même méthode s'applique à d'autres céréales, comme dans le [colzotto des champs](/articles/colzotto-des-champs-creation-culinaire), une création qui remplace le riz par du blé.",
      },
    ],
  },
  {
    slug: "huile-de-colza-en-cuisine",
    title: "L'huile de colza en cuisine : goût, usages et conservation",
    seoTitle: "Huile de colza en cuisine : goût, usages, conservation | Sillon",
    description:
      "Saveur, cuisson, assaisonnement et conservation : ce qu'il faut savoir pour cuisiner avec l'huile de colza et l'associer aux bons produits.",
    excerpt: "Une huile de nos campagnes, au goût de noisette : comment l'utiliser, avec quoi l'associer, comment la conserver.",
    kind: "Ingrédients",
    publishedAt: "2026-11-30",
    readingMinutes: 4,
    imageAlt: "Illustration d'un champ de colza en fleurs jaunes",
    recipes: ["colzotto-des-champs", "salade-de-lentilles-et-legumes", "veloute-de-potimarron"],
    body: [
      {
        type: "p",
        text: "Chaque printemps, le colza colore les paysages d'un jaune vif. Ses graines, pressées, donnent une huile végétale courante dans les cuisines françaises, mais encore peu mise en valeur dans les recettes.",
      },
      { type: "h2", text: "Un goût discret et doux" },
      {
        type: "p",
        text: "L'huile vierge de colza a une saveur douce, qui rappelle la noisette, sans l'intensité d'une huile d'olive. Elle laisse la place aux autres ingrédients tout en apportant de la rondeur.",
      },
      { type: "h2", text: "Cru ou cuit" },
      {
        type: "ul",
        items: [
          "Cru : en vinaigrette, sur une salade de lentilles, sur des légumes vapeur ou en filet final sur un plat chaud. C'est là que son goût s'exprime le mieux.",
          "Cuit : les versions raffinées supportent mieux la chaleur que les huiles vierges. Vérifiez l'étiquette de votre bouteille, qui précise l'usage conseillé.",
        ],
      },
      { type: "h2", text: "Avec quoi l'associer" },
      {
        type: "p",
        text: "Elle s'accorde bien avec la betterave, les légumes verts, les céréales et les légumineuses, ainsi qu'avec le poisson. Dans la [salade de lentilles et légumes croquants](/recettes/salade-de-lentilles-et-legumes), elle peut remplacer l'huile d'olive. Dans le [colzotto des champs](/recettes/colzotto-des-champs), elle sert de matière grasse de cuisson puis de finition.",
      },
      { type: "h2", text: "La conserver" },
      {
        type: "p",
        text: "Comme toutes les huiles, elle craint la lumière, la chaleur et l'air. Gardez la bouteille bien fermée, dans un placard, et consommez-la dans les mois qui suivent l'ouverture. Si elle sent le rance, ne l'utilisez plus.",
      },
    ],
  },
  {
    slug: "legumes-d-hiver-que-cuisiner",
    title: "Légumes d'hiver : que cuisiner de novembre à février ?",
    seoTitle: "Légumes d'hiver : que cuisiner et quelles recettes | Sillon",
    description:
      "Courges, poireaux, pommes de terre, betteraves, lentilles : le panier d'hiver et les recettes qui lui correspondent.",
    excerpt: "Courges, poireaux, racines et légumineuses : ce que l'hiver met sur l'étal, et comment le cuisiner.",
    kind: "Saison",
    publishedAt: "2026-11-18",
    readingMinutes: 4,
    imageAlt: "Illustration de courges, de poireaux, de carottes et de betteraves en vrac",
    recipes: ["veloute-de-potimarron", "quiche-aux-poireaux", "gratin-dauphinois"],
    body: [
      {
        type: "p",
        text: "L'hiver est la saison des légumes qui se gardent, se rôtissent et mijotent. Sur l'étal, les couleurs sont plus sourdes, mais le choix reste large.",
      },
      { type: "h2", text: "Les courges" },
      {
        type: "p",
        text: "Potimarron, butternut, potiron : elles se cuisent en soupe, au four ou en purée. La peau du potimarron se mange, ce qui simplifie la préparation du [velouté de potimarron](/recettes/veloute-de-potimarron). La butternut, plus fine, se rôtit en lamelles dans une [tarte rustique](/recettes/tarte-rustique-legumes-de-saison).",
      },
      { type: "h2", text: "Poireaux, carottes et panais" },
      {
        type: "p",
        text: "Le poireau fond doucement à la poêle et s'invite dans la [quiche aux poireaux](/recettes/quiche-aux-poireaux). Carottes et panais gagnent en douceur au four, où leurs sucres caramélisent.",
      },
      { type: "h2", text: "Pommes de terre" },
      {
        type: "p",
        text: "Valeur sûre de la saison, la pomme de terre à chair ferme est la base d'un [gratin dauphinois](/recettes/gratin-dauphinois) réussi. Les variétés farineuses conviennent plutôt aux purées et aux soupes.",
      },
      { type: "h2", text: "Betteraves et lentilles" },
      {
        type: "p",
        text: "La betterave cuite se déguste en salade, en purée ou mixée pour colorer un plat. Les lentilles vertes, qui ne demandent pas de trempage, se marient avec elle dans la [salade de lentilles et légumes croquants](/recettes/salade-de-lentilles-et-legumes).",
      },
      { type: "h2", text: "Les fruits de saison" },
      {
        type: "p",
        text: "Pommes et poires dominent l'étal. Le [crumble aux pommes](/recettes/crumble-aux-pommes) est la manière la plus simple de les cuisiner.",
      },
    ],
  },
];
