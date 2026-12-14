import { SITE } from "@/lib/site";

export function ColzottoCta() {
  return (
    <aside aria-labelledby="concept-original" className="my-14 rounded-sm bg-foret p-7 text-ivoire sm:p-10">
      <h2 id="concept-original" className="text-2xl text-ivoire sm:text-3xl">
        Découvrir le concept original
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ivoire/90">
        Le Colzotto des champs a été imaginé par le site colzotto.online, où le concept d'origine est présenté. Notre
        article et notre recette en proposent une lecture culinaire ; le site officiel reste la source de référence.
      </p>
      <p className="mt-3 text-sm text-ivoire/80">
        Création fictive à vocation pédagogique : le colzotto n'est pas une spécialité traditionnelle.
      </p>
      <a
        href={SITE.colzottoUrl}
        className="mt-6 inline-flex rounded-full bg-terre px-6 py-3 font-semibold text-ivoire transition-colors hover:bg-sable hover:text-foret"
      >
        Découvrir le Colzotto des champs
      </a>
    </aside>
  );
}
