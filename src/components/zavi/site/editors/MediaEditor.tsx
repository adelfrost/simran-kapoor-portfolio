"use client";

import { useEffect, useState } from "react";
import type { SiteData, MediaItem } from "@/lib/content";
import { Card, GhostButton, GoldButton, SectionHeader, TextField } from "../fields";

interface Props {
  media: SiteData["media"];
  onChange: (next: SiteData["media"]) => void;
}

interface MediaEntry {
  url: string;
  type: "image" | "video";
  name: string;
}

function inferType(url: string): "image" | "video" {
  return /\.(mp4|webm|mov|ogv)(\?|$)/i.test(url) ? "video" : "image";
}

function Thumb({ url, type }: { url: string; type: "image" | "video" }) {
  if (type === "video") {
    return <video src={url} muted playsInline preload="metadata" className="h-full w-full object-cover" />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt="" className="h-full w-full object-cover" />;
}

export function MediaEditor({ media, onChange }: Props) {
  const [available, setAvailable] = useState<MediaEntry[]>([]);
  const [uploadErr, setUploadErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/zavi/media");
        const data = (await res.json()) as { items?: MediaEntry[] };
        setAvailable(data.items || []);
      } catch {
        setAvailable([]);
      }
    })();
  }, [media]);

  function updateItem(i: number, patch: Partial<MediaItem>) {
    const next = media.slice();
    next[i] = { ...next[i], ...patch };
    onChange(next);
  }

  function addFromUrl(entry: MediaEntry) {
    if (media.some((m) => m.url === entry.url)) return;
    onChange([
      ...media,
      { id: `m${Date.now()}`, type: entry.type, url: entry.url, name: entry.name },
    ]);
  }

  async function handleUpload(file: File) {
    setBusy(true);
    setUploadErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/zavi/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; type?: "image" | "video"; name?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadErr(data.error || "Upload failed");
      } else {
        onChange([
          ...media,
          { id: `m${Date.now()}`, type: data.type || inferType(data.url), url: data.url, name: data.name || "Upload" },
        ]);
      }
    } catch {
      setUploadErr("Upload failed");
    } finally {
      setBusy(false);
    }
  }

  // Files on disk that aren't yet catalogued in data.media.
  const uncatalogued = available.filter((a) => !media.some((m) => m.url === a.url));

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Media Library"
        description="Catalogue your images and videos here so they have friendly names in the picker. Upload new files or add any of the assets already on disk."
      />

      <Card>
        <div className="flex flex-wrap items-center gap-3">
          <label
            className={`cursor-pointer rounded-lg bg-[#c9a25e] px-4 py-2 text-[13px] font-semibold text-[#15130f] hover:opacity-90 transition-opacity ${busy ? "opacity-50 pointer-events-none" : ""}`}
          >
            {busy ? "Uploading…" : "Upload image or video"}
            <input
              type="file"
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleUpload(f);
                e.target.value = "";
              }}
            />
          </label>
          {uploadErr && <span className="text-[12px] text-red-400">{uploadErr}</span>}
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-[#c9a25e]">Catalogued media ({media.length})</h3>
        {media.length === 0 ? (
          <p className="text-sm text-[#7d766a] italic">No media catalogued yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {media.map((m, i) => (
              <div key={m.id} className="flex gap-3 rounded-lg border border-[#231f19] bg-[#15130f] p-3">
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-md bg-[#0f0e0c]">
                  <Thumb url={m.url} type={m.type} />
                </div>
                <div className="flex flex-1 flex-col gap-2 min-w-0">
                  <TextField label="Name" value={m.name} onChange={(v) => updateItem(i, { name: v })} />
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-mono text-[#7d766a]">{m.url}</span>
                    <GhostButton danger onClick={() => onChange(media.filter((_, idx) => idx !== i))}>
                      Remove
                    </GhostButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {uncatalogued.length > 0 && (
        <Card>
          <h3 className="mb-1 text-sm font-semibold text-[#c9a25e]">Available on disk ({uncatalogued.length})</h3>
          <p className="mb-4 text-[12px] text-[#7d766a]">
            These files exist in your assets/uploads folders but aren&apos;t catalogued. Add any to give it a friendly name.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {uncatalogued.map((a) => (
              <div key={a.url} className="flex flex-col overflow-hidden rounded-lg border border-[#231f19] bg-[#15130f]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0f0e0c]">
                  <Thumb url={a.url} type={a.type} />
                </div>
                <div className="flex flex-col gap-2 p-2">
                  <span className="truncate text-[11px] text-[#b9b0a0]">{a.name}</span>
                  <GoldButton onClick={() => addFromUrl(a)} className="!py-1 !text-[11px]">
                    Add
                  </GoldButton>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
