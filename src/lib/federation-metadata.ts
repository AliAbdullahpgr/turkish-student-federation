import type { Metadata } from "next";
import { brand } from "./federation-content";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle =
    title === "Home"
      ? `${brand.name} | Global Student Chapters and Culture`
      : `${title} | ${brand.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      url: `${brand.url}${path}`,
      siteName: brand.name,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
