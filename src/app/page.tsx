import type { Metadata } from "next";
import { readContent } from "@/lib/content";
import DianaNav from "@/components/diana/DianaNav";
import DianaHero from "@/components/diana/DianaHero";
import DianaTicker from "@/components/diana/DianaTicker";
import DianaAbout from "@/components/diana/DianaAbout";
import DianaExpertise from "@/components/diana/DianaExpertise";
import DianaWork from "@/components/diana/DianaWork";
import DianaFilms from "@/components/diana/DianaFilms";
import DianaPartnerships from "@/components/diana/DianaPartnerships";
import DianaContact from "@/components/diana/DianaContact";
import DianaFooter from "@/components/diana/DianaFooter";
import GlobalRays from "@/components/diana/GlobalRays";
import Preloader from "@/components/diana/Preloader";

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
  const loaderWords = d.hero.videos.map((v) => v.label).concat(["Loading"]);
  const loaderAssets = [
    d.hero.videos[0]?.src,
    "/assets/video/contact-scrub.mp4",
    d.about.portrait,
    d.work.projects[0]?.image,
  ].filter(Boolean) as string[];

  return (
    <>
      <Preloader wordmark={d.nav.wordmark} words={loaderWords} assets={loaderAssets} />

      {/* Page-wide atmospheric light layer (behind content; hero covers it) */}
      <GlobalRays />

      {/* All content sits above the rays */}
      <div className="relative z-10">
        <DianaNav nav={d.nav} />
        <main>
          <DianaHero hero={d.hero} />
          <DianaTicker items={d.ticker.items} />
          <DianaAbout about={d.about} />
          <DianaExpertise expertise={d.expertise} />
          <DianaWork work={d.work} />
          <DianaFilms films={d.films} />
          <DianaPartnerships partnerships={d.partnerships} />
          <DianaContact contact={d.contact} social={d.site.social} />
        </main>
        <DianaFooter footer={d.footer} nav={d.nav} />
      </div>
    </>
  );
}
