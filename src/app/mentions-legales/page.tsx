import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "Mentions légales | Sillon",
  description: "Mentions légales du blog culinaire Sillon : éditeur, hébergeur, propriété intellectuelle et contact.",
  path: "/mentions-legales",
});

export default function LegalPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Mentions légales", path: "/mentions-legales" }]} />
      <div className="max-w-2xl text-lg leading-8">
        <h1 className="mt-6 text-4xl sm:text-5xl">Mentions légales</h1>
        <h2 className="mt-10 text-2xl">Éditeur du site</h2>
        <p className="mt-3">{SITE.legalEditor}</p>
        <p className="mt-2">Contact : {SITE.contactEmail}</p>
        <h2 className="mt-10 text-2xl">Hébergeur</h2>
        <p className="mt-3">{SITE.legalHost}</p>
        <h2 className="mt-10 text-2xl">Propriété intellectuelle</h2>
        <p className="mt-3">
          Les textes et les recettes publiés sur ce site sont protégés par le droit d'auteur. Toute reproduction, même partielle, nécessite
          l'accord préalable de l'éditeur, sauf courte citation accompagnée d'un lien vers la page d'origine.
        </p>
        <h2 className="mt-10 text-2xl">Liens et créations tierces</h2>
        <p className="mt-3">
          Le colzotto des champs est une création imaginée par le site colzotto.online. Le lien vers ce site est publié à titre informatif.
          Sillon n'est pas responsable du contenu des sites tiers.
        </p>
        <h2 className="mt-10 text-2xl">Responsabilité</h2>
        <p className="mt-3">
          Les recettes ont une vocation informative. Les temps et les quantités sont indicatifs et à adapter. En cas d'allergie ou de
          régime particulier, vérifiez la composition de chaque ingrédient.
        </p>
      </div>
    </div>
  );
}
