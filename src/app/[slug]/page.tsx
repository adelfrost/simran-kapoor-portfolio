import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readContent } from "@/lib/content";

interface Params {
  params: Promise<{ slug: string }>;
}

// Paths that belong to the app itself and must never be treated as custom pages.
const RESERVED = new Set(["zavi", "admin", "api"]);

function findPage(slug: string) {
  const content = readContent();
  return content.pages.find((p) => p.slug === slug && p.visible);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) return {};
  return {
    title: page.seoTitle || page.name,
    description: page.seoDescription,
    robots: { index: true, follow: true },
  };
}

export default async function CustomPage({ params }: Params) {
  const { slug } = await params;
  if (RESERVED.has(slug)) notFound();

  const content = readContent();
  const page = content.pages.find((p) => p.slug === slug && p.visible);
  if (!page) notFound();

  const { nav, footer, site } = content;

  return (
    <div className="min-h-screen bg-[#0b0a08] text-[#ece7dd]" style={{ fontFamily: "Figtree, system-ui, sans-serif" }}>
      {/* Lightweight header (consistent with the site's dark theme) */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0b0a08]/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 md:px-8">
          <a href="/" className="font-serif text-lg tracking-wide text-[#ece7dd]">
            {nav.wordmark}
          </a>
          <nav className="hidden gap-6 md:flex">
            {nav.links.map((l) => (
              <a
                key={l.href + l.label}
                href={l.href.startsWith("#") ? `/${l.href}` : l.href}
                className="text-[13px] text-[rgba(236,231,221,0.6)] transition-colors hover:text-[#c9a25e]"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={nav.cta.href}
            className="rounded-full border border-[#c9a25e]/40 px-4 py-1.5 text-[12.5px] text-[#c9a25e] transition-colors hover:bg-[#c9a25e]/10"
          >
            {nav.cta.label}
          </a>
        </div>
      </header>

      {/* Page body */}
      <main className="mx-auto max-w-[820px] px-6 py-16 md:px-8 md:py-24">
        <article
          className="zavi-page-body"
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
      </main>

      {/* Lightweight footer */}
      <footer className="border-t border-white/[0.06] bg-[#0b0a08] px-6 py-8 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 md:flex-row">
          <span className="text-xs text-[rgba(236,231,221,0.4)]">{footer.copy}</span>
          <span className="text-xs text-[rgba(236,231,221,0.4)]">{footer.tagline || site.tagline}</span>
        </div>
      </footer>
    </div>
  );
}
