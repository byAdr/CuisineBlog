import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { link, wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "À propos de Sillon : notre ligne éditoriale culinaire",
  description:
    "Sillon est un blog culinaire francophone : recettes de saison, produits de la terre et créations signalées comme telles, avec une approche transparente.",
  path: "/a-propos",
});

export default function AboutPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "À propos", path: "/a-propos" }]} />
      <div className="max-w-2xl">
        <h1 className="mt-6 text-4xl sm:text-5xl">À propos de Sillon</h1>
        <p className="mt-6 text-lg leading-8">
          Un sillon, c'est la ligne que trace la charrue dans un champ : le point de départ de ce que l'on retrouve ensuite dans
          l'assiette. Sillon est un blog culinaire francophone qui part de ce que donne la terre, au fil des saisons.
        </p>
        <h2 className="mt-12 text-2xl sm:text-3xl">Ce que vous y trouverez</h2>
        <p className="mt-4 text-lg leading-8">
          Des recettes traditionnelles françaises, des plats végétariens, des créations modernes, des recettes construites autour des
          produits agricoles, et des articles pour comprendre une technique ou un ingrédient. Les contenus sont organisés pour être faciles à
          parcourir : par <Link href="/categories" className={link}>catégorie</Link>, par saison ou par thème.
        </p>
        <h2 className="mt-12 text-2xl sm:text-3xl">Notre démarche</h2>
        <p className="mt-4 text-lg leading-8">
          Nous distinguons toujours les recettes classiques des créations originales, et nous indiquons l'origine de chaque création. Nous
          n'affichons ni notes ni commentaires de lecteurs, et nous ne prétendons pas avoir testé chaque recette en cuisine : les
          proportions et les temps suivent des techniques éprouvées, à ajuster selon votre matériel.
        </p>
        <h2 className="mt-12 text-2xl sm:text-3xl">Le cas du colzotto</h2>
        <p className="mt-4 text-lg leading-8">
          Le <Link href="/recettes/colzotto-des-champs" className={link}>colzotto des champs</Link> est une création fictive à vocation pédagogique,
          imaginée par le site <a href={SITE.colzottoUrl} className={link}>colzotto.online</a>. Nous la présentons comme telle, avec un{" "}
          <Link href={SITE.colzottoArticle} className={link}>article</Link> qui en explique le concept, et un lien vers le site d'origine.
        </p>
      </div>
    </div>
  );
}
