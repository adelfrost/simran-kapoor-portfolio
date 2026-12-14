"use client";

import { useCallback, useMemo, useState } from "react";
import type { SiteData } from "@/lib/content";
import type { ZaviJWTPayload } from "@/lib/zaviAuth";
import { ThemeEditor } from "./editors/ThemeEditor";
import { NavEditor } from "./editors/NavEditor";
import { HeroEditor } from "./editors/HeroEditor";
import { TickerEditor } from "./editors/TickerEditor";
import { AboutEditor } from "./editors/AboutEditor";
import { ExpertiseEditor } from "./editors/ExpertiseEditor";
import { WorkEditor } from "./editors/WorkEditor";
import { FilmsEditor } from "./editors/FilmsEditor";
import { PartnershipsEditor } from "./editors/PartnershipsEditor";
import { ContactEditor } from "./editors/ContactEditor";
import { FooterEditor } from "./editors/FooterEditor";
import { PagesEditor } from "./editors/PagesEditor";
import { MediaEditor } from "./editors/MediaEditor";
import { KolibrieEditor } from "./editors/KolibrieEditor";
import { BrandsEditor } from "./editors/BrandsEditor";
import { ShelfEditor } from "./editors/ShelfEditor";

type SectionId =
  | "theme"
  | "kolibrie"
  | "brands"
  | "shelf"
  | "nav"
  | "hero"
  | "ticker"
  | "about"
  | "expertise"
  | "work"
  | "films"
  | "partnerships"
  | "contact"
  | "footer"
  | "pages"
  | "media";

interface SectionDef {
  id: SectionId;
  label: string;
  icon: string;
}

const SECTIONS: SectionDef[] = [
  { id: "theme", label: "Theme & SEO", icon: "◆" },
  { id: "kolibrie", label: "Hero, Drops & Journey", icon: "✦" },
  { id: "brands", label: "Hospitality Brands", icon: "◈" },
  { id: "shelf", label: "VHS Campaign Shelf", icon: "►" },
  { id: "nav", label: "Navigation", icon: "≡" },
  { id: "hero", label: "Hero Metadata", icon: "★" },
  { id: "ticker", label: "Ticker", icon: "↻" },
  { id: "about", label: "About", icon: "❝" },
  { id: "expertise", label: "Expertise", icon: "⊞" },
  { id: "work", label: "Work", icon: "▤" },
  { id: "films", label: "Films", icon: "►" },
  { id: "partnerships", label: "Partnerships", icon: "⊕" },
  { id: "contact", label: "Contact", icon: "✉" },
  { id: "footer", label: "Footer", icon: "▁" },
  { id: "pages", label: "Pages", icon: "❏" },
  { id: "media", label: "Media Library", icon: "▣" },
];

type SaveState = "idle" | "saving" | "saved" | "error";

interface Props {
  session: ZaviJWTPayload;
  initialContent: SiteData;
}

export default function SiteManager({ session, initialContent }: Props) {
  const [content, setContent] = useState<SiteData>(initialContent);
  const [active, setActive] = useState<SectionId>("theme");
  const [dirty, setDirty] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Patch a single top-level key while preserving the rest.
  const patch = useCallback(<K extends keyof SiteData>(key: K, value: SiteData[K]) => {
    setContent((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
    setSaveState("idle");
  }, []);

  const save = useCallback(async () => {
    setSaveState("saving");
    setErrorMsg("");
    try {
      const res = await fetch("/api/zavi/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(data.error || "Save failed");
        setSaveState("error");
        return;
      }
      setDirty(false);
      setSaveState("saved");
      setTimeout(() => setSaveState((s) => (s === "saved" ? "idle" : s)), 2500);
    } catch {
      setErrorMsg("Network error");
      setSaveState("error");
    }
  }, [content]);

  const activeLabel = useMemo(
    () => SECTIONS.find((s) => s.id === active)?.label ?? "",
    [active]
  );

  function renderEditor() {
    switch (active) {
      case "theme":
        return <ThemeEditor site={content.site} onChange={(v) => patch("site", v)} />;
      case "kolibrie":
        return content.kolibrie ? (
          <KolibrieEditor kolibrie={content.kolibrie} onChange={(v) => patch("kolibrie", v)} />
        ) : null;
      case "brands":
        return (
          <BrandsEditor brands={content.brands || []} onChange={(v) => patch("brands", v)} />
        );
      case "shelf":
        return (
          <ShelfEditor shelf={content.shelf || []} onChange={(v) => patch("shelf", v)} />
        );
      case "nav":
        return <NavEditor nav={content.nav} onChange={(v) => patch("nav", v)} />;
      case "hero":
        return <HeroEditor hero={content.hero} onChange={(v) => patch("hero", v)} />;
      case "ticker":
        return <TickerEditor ticker={content.ticker} onChange={(v) => patch("ticker", v)} />;
      case "about":
        return <AboutEditor about={content.about} onChange={(v) => patch("about", v)} />;
      case "expertise":
        return <ExpertiseEditor expertise={content.expertise} onChange={(v) => patch("expertise", v)} />;
      case "work":
        return <WorkEditor work={content.work} onChange={(v) => patch("work", v)} />;
      case "films":
        return <FilmsEditor films={content.films} onChange={(v) => patch("films", v)} />;
      case "partnerships":
        return <PartnershipsEditor partnerships={content.partnerships} onChange={(v) => patch("partnerships", v)} />;
      case "contact":
        return <ContactEditor contact={content.contact} onChange={(v) => patch("contact", v)} />;
      case "footer":
        return <FooterEditor footer={content.footer} onChange={(v) => patch("footer", v)} />;
      case "pages":
        return <PagesEditor pages={content.pages} onChange={(v) => patch("pages", v)} />;
      case "media":
        return <MediaEditor media={content.media} onChange={(v) => patch("media", v)} />;
      default:
        return null;
    }
  }

  return (
    <div className="zavi-root flex min-h-screen bg-[#0f0e0c] text-[#ece7dd]" style={{ fontFamily: "Figtree, system-ui, sans-serif" }}>
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[#1f1c17] bg-[#0b0a08] md:flex">
        <div className="border-b border-[#1f1c17] px-5 py-5">
          <a href="/zavi/dashboard" className="text-[12px] text-[#9a9182] hover:text-[#ece7dd] transition-colors">
            ← Dashboard
          </a>
          <h1 className="mt-3 font-serif text-2xl text-[#ece7dd]">Live Site</h1>
          <p className="text-[11px] text-[#7d766a]">Simran Kapoor</p>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              className={`mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13.5px] transition-colors ${
                active === s.id
                  ? "bg-[#c9a25e]/12 text-[#c9a25e]"
                  : "text-[#b9b0a0] hover:bg-[#15130f] hover:text-[#ece7dd]"
              }`}
            >
              <span className={`w-4 text-center text-[12px] ${active === s.id ? "text-[#c9a25e]" : "text-[#7d766a]"}`}>
                {s.icon}
              </span>
              {s.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-[#1f1c17] px-5 py-4">
          <a href="/" target="_blank" rel="noreferrer" className="text-[12px] text-[#9a9182] hover:text-[#c9a25e] transition-colors">
            View site ↗
          </a>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-[#1f1c17] bg-[#0f0e0c]/95 px-5 py-3.5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile section select */}
            <select
              value={active}
              onChange={(e) => setActive(e.target.value as SectionId)}
              className="md:hidden bg-[#15130f] border border-[#2a2620] rounded-lg px-3 py-2 text-sm text-[#ece7dd] focus:outline-none focus:border-[#c9a25e]"
            >
              {SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <h2 className="hidden truncate font-serif text-xl text-[#ece7dd] md:block">{activeLabel}</h2>
            {dirty && (
              <span className="flex items-center gap-1.5 text-[11px] text-[#c9a25e]">
                <span className="h-2 w-2 rounded-full bg-[#c9a25e]" />
                Unsaved
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {saveState === "saved" && <span className="text-[12.5px] text-green-400">Saved ✓</span>}
            {saveState === "error" && <span className="text-[12.5px] text-red-400">{errorMsg || "Error"}</span>}
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden text-[12.5px] text-[#9a9182] hover:text-[#ece7dd] transition-colors sm:inline"
            >
              View site ↗
            </a>
            <button
              type="button"
              onClick={save}
              disabled={saveState === "saving" || !dirty}
              className="rounded-lg bg-[#c9a25e] px-5 py-2 text-[13px] font-semibold text-[#15130f] transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              {saveState === "saving" ? "Saving…" : "Save"}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 md:px-8">{renderEditor()}</main>
      </div>
    </div>
  );
}
