import type { Metadata } from "next";
import { SITE, abs } from "./site";

type Options = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

export function buildMetadata({ title, description, path, image, imageAlt, type = "website", publishedTime }: Options): Metadata {
  const url = abs(path);
  const images = image ? [{ url: abs(image), width: 1200, height: 800, alt: imageAlt ?? title }] : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: images?.map((item) => item.url) },
  };
}
