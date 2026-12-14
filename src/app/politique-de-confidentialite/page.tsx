import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "Politique de confidentialité | Sillon",
  description: "Données personnelles, newsletter, cookies et droits des lecteurs : la politique de confidentialité du blog Sillon.",
  path: "/politique-de-confidentialite",
});

export default function PrivacyPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs
        items={[
          { name: "Accueil", path: "/" },
          { name: "Politique de confidentialité", path: "/politique-de-confidentialite" },
        ]}
      />
      <div className="max-w-2xl text-lg leading-8">
        <h1 className="mt-6 text-4xl sm:text-5xl">Politique de confidentialité</h1>
        <h2 className="mt-10 text-2xl">Données collectées</h2>
        <p className="mt-3">
          La navigation sur le site ne nécessite aucun compte. Les seules données personnelles que vous pouvez nous transmettre sont votre
          adresse e-mail, lorsque vous vous inscrivez à la newsletter ou que vous nous écrivez.
        </p>
        <h2 className="mt-10 text-2xl">Finalités</h2>
        <p className="mt-3">
          Votre adresse e-mail sert uniquement à vous envoyer les nouvelles recettes et articles, ou à répondre à votre message. Elle n'est ni
          vendue ni cédée.
        </p>
        <h2 className="mt-10 text-2xl">Cookies et mesure d'audience</h2>
        <p className="mt-3">
          Le site ne dépose aucun cookie publicitaire. Si un outil de mesure d'audience est ajouté, cette page sera mise à jour et le
          consentement sera demandé lorsque la réglementation l'exige.
        </p>
        <h2 className="mt-10 text-2xl">Vos droits</h2>
        <p className="mt-3">
          Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition concernant vos données.
          Pour l'exercer, écrivez à {SITE.contactEmail}. Vous pouvez aussi introduire une réclamation auprès de la CNIL.
        </p>
      </div>
    </div>
  );
}
