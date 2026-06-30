"use client";

import type { SiteData } from "@/lib/content";
import { Card, SectionHeader } from "../fields";
import { StringListEditor } from "./StringListEditor";

interface Props {
  ticker: SiteData["ticker"];
  onChange: (next: SiteData["ticker"]) => void;
}

export function TickerEditor({ ticker, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Ticker"
        description="The scrolling marquee of keywords between the hero and the about section."
      />
      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Ticker items</h3>
        <StringListEditor
          items={ticker.items}
          onChange={(items) => onChange({ ...ticker, items })}
          addLabel="Add ticker item"
          placeholder="e.g. Destination Marketing"
        />
      </Card>
    </div>
  );
}
