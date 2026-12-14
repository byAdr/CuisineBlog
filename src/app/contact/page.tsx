import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { link, wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "Contact : écrire à la rédaction de Sillon",
  description: "Une question, une suggestion de recette ou une correction à signaler ? Écrivez à la rédaction de Sillon par e-mail.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <div className="max-w-2xl">
        <h1 className="mt-6 text-4xl sm:text-5xl">Contact</h1>
        <p className="mt-6 text-lg leading-8">
          Une question sur une recette, une correction à signaler, une idée d'article ? Écrivez-nous à l'adresse suivante :
        </p>
        <p className="mt-4 font-display text-2xl">
          <a href={`mailto:${SITE.contactEmail}`} className={link}>
            {SITE.contactEmail}
          </a>
        </p>
        <p className="mt-6 text-lg leading-8">
          Indiquez le titre de la recette ou de l'article concerné pour nous aider à retrouver rapidement le contenu.
        </p>
      </div>
    </div>
  );
}
