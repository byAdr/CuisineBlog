import { ArticleRow } from "@/components/ArticleRow";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { sortedArticles } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

export const metadata = buildMetadata({
  title: "Articles et conseils culinaires : techniques, ingrédients | Sillon",
  description:
    "Techniques de cuisine, guides d'ingrédients et idées de saison : nos articles pour mieux cuisiner, du risotto aux légumes d'hiver.",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <div className={`${wrap} py-10 sm:py-14`}>
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Articles", path: "/articles" }]} />
      <h1 className="mt-6 text-4xl sm:text-5xl">Articles et conseils culinaires</h1>
      <p className="mt-4 max-w-2xl text-lg">Des repères de technique, des guides d'ingrédients et des idées de saison.</p>
      <div className="mt-10 border-b border-foret/25">
        {sortedArticles.map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
