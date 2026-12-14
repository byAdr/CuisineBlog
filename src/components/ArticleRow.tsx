import Link from "next/link";
import type { Article } from "@/data/types";
import { formatDate } from "@/lib/content";

export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group relative grid gap-2 border-t border-foret/25 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
      <p className="text-sm font-medium text-terre-fonce">{article.kind}</p>
      <div>
        <h3 className="text-2xl">
          <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-2xl text-encre/80">{article.excerpt}</p>
        <p className="mt-2 text-sm text-encre/70">
          {formatDate(article.publishedAt)}, lecture {article.readingMinutes} min
        </p>
      </div>
    </article>
  );
}
