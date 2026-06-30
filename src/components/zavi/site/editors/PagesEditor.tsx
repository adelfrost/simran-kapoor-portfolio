"use client";

import type { SiteData, CustomPage } from "@/lib/content";
import { Card, SectionHeader, TextArea, TextField, Toggle } from "../fields";
import { ListEditor } from "../ListEditor";

interface Props {
  pages: SiteData["pages"];
  onChange: (next: SiteData["pages"]) => void;
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function PagesEditor({ pages, onChange }: Props) {
  // Keep the `order` field in sync with array position whenever the list changes.
  function commit(next: CustomPage[]) {
    onChange(next.map((p, i) => ({ ...p, order: i })));
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Pages"
        description="Standalone pages with their own URL (e.g. /services). Each renders your HTML inside the site's dark shell. Reserved paths like /zavi and /api always take priority."
      />

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Custom pages</h3>
        <ListEditor<CustomPage>
          items={pages}
          onChange={commit}
          makeNew={() => ({
            id: `pg${Date.now()}`,
            name: "New page",
            slug: "new-page",
            visible: false,
            order: pages.length,
            seoTitle: "",
            seoDescription: "",
            html: "<h1>New page</h1>\n<p>Edit this content in the admin.</p>",
          })}
          addLabel="Add page"
          itemTitle={(p) => p.name}
          itemSubtitle={(p) => `/${p.slug}${p.visible ? "" : " · hidden"}`}
          renderItem={(page, _i, update) => (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  label="Page name"
                  value={page.name}
                  onChange={(v) =>
                    update(
                      page.slug === slugify(page.name)
                        ? { name: v, slug: slugify(v) }
                        : { name: v }
                    )
                  }
                />
                <TextField
                  label="Slug (URL)"
                  hint="The page lives at /your-slug"
                  value={page.slug}
                  onChange={(v) => update({ slug: slugify(v) })}
                />
              </div>
              <Toggle
                label="Visible"
                hint="When off, the page returns a not-found and is unreachable."
                checked={page.visible}
                onChange={(v) => update({ visible: v })}
              />
              <TextField label="SEO title" value={page.seoTitle} onChange={(v) => update({ seoTitle: v })} />
              <TextArea label="SEO description" value={page.seoDescription} onChange={(v) => update({ seoDescription: v })} rows={2} />
              <TextArea
                label="Page content (HTML)"
                hint="Write HTML directly. Tags like <h1>, <p>, <a>, <img>, <ul> are supported."
                value={page.html}
                onChange={(v) => update({ html: v })}
                rows={12}
                mono
              />
              {page.visible && (
                <a
                  href={`/${page.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12.5px] text-[#c9a25e] hover:underline"
                >
                  View /{page.slug} ↗
                </a>
              )}
            </div>
          )}
        />
      </Card>
    </div>
  );
}
