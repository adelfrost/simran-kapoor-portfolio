import type { SiteData } from "@/lib/content";

interface DianaFooterProps {
  footer: SiteData["footer"];
  nav: SiteData["nav"];
}

export default function DianaFooter({ footer, nav }: DianaFooterProps) {
  return (
    <footer className="bg-ink border-t border-white/10 py-10">
      <div className="max-w-shell mx-auto px-5 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <span className="text-xs text-bone/40">{footer.copy}</span>

        <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4">
          <span className="text-xs text-bone/40">{footer.tagline}</span>
          <span className="hidden md:block text-bone/20">·</span>
          <span className="text-xs text-bone/40">{footer.note}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] text-bone/25 tracking-[0.18em] uppercase">
            {nav.wordmark}
          </span>
        </div>
      </div>
    </footer>
  );
}
