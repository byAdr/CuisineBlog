import { asset } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ColzottoCta } from "@/components/ColzottoCta";
import { JsonLd } from "@/components/JsonLd";
import { RecipeCard } from "@/components/RecipeCard";
import { RichText } from "@/components/RichText";
import { articles } from "@/data/articles";
import type { Block } from "@/data/types";
import { formatDate, getArticle, recipesOfArticle, sortedArticles } from "@/lib/content";
import { articleLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { wrap } from "@/lib/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => articles.map((article) => ({ slug: article.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/articles/${article.slug}`,
    image: `/images/articles/${article.slug}.jpg`,
    imageAlt: article.imageAlt,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

function renderBlock(block: Block, index: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={index} className="mt-12 text-2xl sm:text-3xl">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p key={index} className="mt-5 text-lg leading-8">
          <RichText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul key={index} className="mt-5 list-disc space-y-3 pl-5 text-lg leading-8 marker:text-terre">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "cta":
      return <ColzottoCta key={index} />;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const path = `/articles/${article.slug}`;
  const recipes = recipesOfArticle(article);
  const more = sortedArticles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={articleLd(article)} />
      <article className={`${wrap} py-10 sm:py-14`}>
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Articles", path: "/articles" },
            { name: article.title, path },
          ]}
        />
        <header className="mt-6 max-w-3xl">
          <p className="text-sm font-medium text-terre-fonce">{article.kind}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-sm text-encre/75">
            Publié le {formatDate(article.publishedAt)}, lecture {article.readingMinutes} min
          </p>
        </header>
        <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-sm bg-sable">
          <Image
            src={asset(`/images/articles/${article.slug}.webp`)}
            alt={article.imageAlt}
            fill
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="max-w-2xl">{article.body.map(renderBlock)}</div>

        <section aria-labelledby="recettes-liees" className="mt-16">
          <h2 id="recettes-liees" className="text-3xl">
            Recettes à essayer
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>

        <section aria-labelledby="autres-articles" className="mt-16">
          <h2 id="autres-articles" className="text-3xl">
            À lire aussi
          </h2>
          <ul className="mt-6 space-y-3">
            {more.map((item) => (
              <li key={item.slug}>
                <Link href={`/articles/${item.slug}`} className="font-display text-xl text-foret underline decoration-terre underline-offset-4">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
