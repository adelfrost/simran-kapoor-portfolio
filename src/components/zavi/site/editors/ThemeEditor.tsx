"use client";

import type { SiteData } from "@/lib/content";
import { Card, ColorField, SectionHeader, TextArea, TextField } from "../fields";
import { MediaPicker } from "../MediaPicker";

interface Props {
  site: SiteData["site"];
  onChange: (next: SiteData["site"]) => void;
}

export function ThemeEditor({ site, onChange }: Props) {
  const set = <K extends keyof SiteData["site"]>(key: K, value: SiteData["site"][K]) =>
    onChange({ ...site, [key]: value });

  const setTheme = (key: keyof SiteData["site"]["theme"], value: string) =>
    onChange({ ...site, theme: { ...site.theme, [key]: value } });

  const setSocial = (key: keyof SiteData["site"]["social"], value: string) =>
    onChange({ ...site, social: { ...site.social, [key]: value } });

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Theme & SEO"
        description="Site-wide identity: search-engine text, social links, brand colours and the share image."
      />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Site identity & SEO</h3>
        <div className="flex flex-col gap-4">
          <TextField
            label="Site title"
            hint="Internal title for this site."
            value={site.title}
            onChange={(v) => set("title", v)}
          />
          <TextField
            label="Tagline"
            value={site.tagline}
            onChange={(v) => set("tagline", v)}
          />
          <TextField
            label="SEO title"
            hint="Shown in the browser tab and Google results."
            value={site.seoTitle}
            onChange={(v) => set("seoTitle", v)}
          />
          <TextArea
            label="SEO description"
            hint="The grey summary line under your title in search results."
            value={site.seoDescription}
            onChange={(v) => set("seoDescription", v)}
            rows={3}
          />
          <MediaPicker
            label="Social share image (OG image)"
            hint="The preview image when your link is shared on social media."
            value={site.ogImage}
            onChange={(v) => set("ogImage", v)}
            accept="image"
          />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Brand colours</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ColorField label="Ink (background)" value={site.theme.ink} onChange={(v) => setTheme("ink", v)} />
          <ColorField label="Ink 2 (raised surface)" value={site.theme.ink2} onChange={(v) => setTheme("ink2", v)} />
          <ColorField label="Bone (main text)" value={site.theme.bone} onChange={(v) => setTheme("bone", v)} />
          <ColorField label="Bone dim (muted text)" value={site.theme.boneDim} onChange={(v) => setTheme("boneDim", v)} />
          <ColorField label="Paper (light section)" value={site.theme.paper} onChange={(v) => setTheme("paper", v)} />
          <ColorField label="Gold (accent)" value={site.theme.gold} onChange={(v) => setTheme("gold", v)} />
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Social & contact</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField label="Email" value={site.social.email} onChange={(v) => setSocial("email", v)} />
          <TextField label="WhatsApp" value={site.social.whatsapp} onChange={(v) => setSocial("whatsapp", v)} />
          <TextField label="LinkedIn URL" value={site.social.linkedin} onChange={(v) => setSocial("linkedin", v)} />
          <TextField label="Instagram URL" value={site.social.instagram} onChange={(v) => setSocial("instagram", v)} />
        </div>
      </Card>
    </div>
  );
}
