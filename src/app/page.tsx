import type { Metadata } from "next";
import { readContent } from "@/lib/content";
import SimranPortfolio from "@/components/simran/SimranPortfolio";

// Always read the latest content (so admin edits reflect without a rebuild)
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const d = readContent();
  return {
    title: d.site.seoTitle,
    description: d.site.seoDescription,
    openGraph: {
      title: d.site.seoTitle,
      description: d.site.seoDescription,
      images: [d.site.ogImage],
      type: "website",
    },
  };
}

export default function Home() {
  const d = readContent();
  return <SimranPortfolio data={d} />;
}
