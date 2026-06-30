"use client";

import type { SiteData, NavLink } from "@/lib/content";
import { Card, SectionHeader, TextField } from "../fields";
import { ListEditor } from "../ListEditor";

interface Props {
  nav: SiteData["nav"];
  onChange: (next: SiteData["nav"]) => void;
}

export function NavEditor({ nav, onChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Navigation"
        description="The top menu: your wordmark, the section links, the call-to-action button and the clock."
      />

      <Card>
        <div className="flex flex-col gap-4">
          <TextField
            label="Wordmark"
            hint="The brand text shown in the top-left of the navigation bar."
            value={nav.wordmark}
            onChange={(v) => onChange({ ...nav, wordmark: v })}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="CTA label"
              value={nav.cta.label}
              onChange={(v) => onChange({ ...nav, cta: { ...nav.cta, label: v } })}
            />
            <TextField
              label="CTA link"
              hint="e.g. mailto:you@email.com or #contact"
              value={nav.cta.href}
              onChange={(v) => onChange({ ...nav, cta: { ...nav.cta, href: v } })}
            />
            <TextField
              label="Clock label"
              hint="Short city code, e.g. DOH"
              value={nav.clock.label}
              onChange={(v) => onChange({ ...nav, clock: { ...nav.clock, label: v } })}
            />
            <TextField
              label="Clock timezone"
              hint="IANA timezone, e.g. Asia/Qatar"
              value={nav.clock.timezone}
              onChange={(v) => onChange({ ...nav, clock: { ...nav.clock, timezone: v } })}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Menu links</h3>
        <ListEditor<NavLink>
          items={nav.links}
          onChange={(links) => onChange({ ...nav, links })}
          makeNew={() => ({ index: "", label: "New link", href: "#" })}
          addLabel="Add link"
          itemTitle={(l) => l.label}
          itemSubtitle={(l) => l.href}
          renderItem={(link, _i, update) => (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <TextField label="Index" hint="e.g. 01" value={link.index} onChange={(v) => update({ index: v })} />
              <TextField label="Label" value={link.label} onChange={(v) => update({ label: v })} />
              <TextField label="Link (href)" value={link.href} onChange={(v) => update({ href: v })} />
            </div>
          )}
        />
      </Card>
    </div>
  );
}
