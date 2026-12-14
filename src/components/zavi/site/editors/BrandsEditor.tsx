"use client";

import type { HospitalityBrand } from "@/lib/content";
import { SectionHeader, Card, TextField, TextArea, Toggle } from "../fields";
import { ListEditor } from "../ListEditor";

interface Props {
  brands: HospitalityBrand[];
  onChange: (next: HospitalityBrand[]) => void;
}

export function BrandsEditor({ brands, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Hospitality Brands"
        description="Manage the luxury properties shown in the Brand Selector (Mondrian Doha, Waldorf Astoria, The Chedi, Kempinski, IHG Future)."
      />
      <Card>
        <ListEditor
          items={brands}
          addLabel="+ Add brand"
          emptyHint="No brands added."
          onChange={onChange}
          makeNew={() => ({
            id: `brand_${Date.now()}`,
            name: "New Property",
            shortName: "PROPERTY",
            location: "Doha, Qatar",
            role: "Marketing Manager",
            period: "2026",
            highlight: "",
            badgeText: "NEW",
            accentColor: "#ef4a23",
            isFuture: false,
          })}
          itemTitle={(b, i) => `${i + 1}. ${b.name} (${b.badgeText})`}
          renderItem={(b, _, update) => (
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <TextField label="Brand ID" value={b.id} onChange={(id) => update({ id })} />
                <TextField label="Name" value={b.name} onChange={(name) => update({ name })} />
                <TextField label="Tab Short Name" value={b.shortName} onChange={(shortName) => update({ shortName })} />
                <TextField label="Badge Text" value={b.badgeText} onChange={(badgeText) => update({ badgeText })} />
                <TextField label="Role" value={b.role} onChange={(role) => update({ role })} />
                <TextField label="Period" value={b.period} onChange={(period) => update({ period })} />
              </div>
              <TextArea label="Highlight" value={b.highlight} onChange={(highlight) => update({ highlight })} rows={2} />
              <Toggle label="Mark as Future Chapter" checked={Boolean(b.isFuture)} onChange={(isFuture) => update({ isFuture })} />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
