"use client";

import { useEffect, useState } from "react";
import { FieldLabel } from "./fields";

interface MediaEntry {
  url: string;
  type: "image" | "video";
  name: string;
}

interface MediaPickerProps {
  label: string;
  hint?: string;
  value: string;
  onChange: (url: string) => void;
  /** Restrict the picker to a single kind. Defaults to both. */
  accept?: "image" | "video" | "all";
}

function MediaThumb({ url, type }: { url: string; type: "image" | "video" }) {
  if (!url) {
    return (
      <div className="flex h-full w-full items-center justify-center text-[10px] text-[#5c564b]">
        Empty
      </div>
    );
  }
  if (type === "video") {
    return (
      <video
        src={url}
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt="" className="h-full w-full object-cover" />;
}

function inferType(url: string): "image" | "video" {
  return /\.(mp4|webm|mov|ogv)(\?|$)/i.test(url) ? "video" : "image";
}

export function MediaPicker({ label, hint, value, onChange, accept = "all" }: MediaPickerProps) {
  const [open, setOpen] = useState(false);
  const currentType = inferType(value);

  return (
    <div>
      <FieldLabel label={label} hint={hint} />
      <div className="flex gap-3">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-[#2a2620] bg-[#15130f]">
          <MediaThumb url={value} type={currentType} />
        </div>
        <div className="flex flex-1 flex-col gap-2 min-w-0">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-lg bg-[#c9a25e] px-3 py-1.5 text-[12.5px] font-semibold text-[#15130f] hover:opacity-90 transition-opacity"
            >
              Choose from library
            </button>
            <UploadButton accept={accept} onUploaded={(u) => onChange(u)} />
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="rounded-lg border border-[#2a2620] px-3 py-1.5 text-[12.5px] text-[#9a9182] hover:text-[#ece7dd] hover:border-[#c9a25e]/50 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
          <input
            type="text"
            value={value}
            placeholder="/assets/img/photo.jpg or https://…"
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-[#15130f] border border-[#2a2620] rounded-lg px-3 py-2 text-[12.5px] font-mono text-[#ece7dd] placeholder-[#5c564b] focus:outline-none focus:border-[#c9a25e] transition-colors"
          />
        </div>
      </div>

      {open && (
        <MediaLibraryModal
          accept={accept}
          current={value}
          onClose={() => setOpen(false)}
          onSelect={(url) => {
            onChange(url);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function UploadButton({
  accept,
  onUploaded,
}: {
  accept: "image" | "video" | "all";
  onUploaded: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const acceptAttr =
    accept === "image"
      ? "image/*"
      : accept === "video"
      ? "video/*"
      : "image/*,video/*";

  async function handleFile(file: File) {
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/zavi/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setErr(data.error || "Upload failed");
      } else {
        onUploaded(data.url);
      }
    } catch {
      setErr("Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="inline-flex flex-col">
      <label
        className={`cursor-pointer rounded-lg border border-[#2a2620] px-3 py-1.5 text-[12.5px] font-medium text-[#b9b0a0] hover:border-[#c9a25e]/50 hover:text-[#ece7dd] transition-colors ${
          busy ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        {busy ? "Uploading…" : "Upload"}
        <input
          type="file"
          accept={acceptAttr}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
            e.target.value = "";
          }}
        />
      </label>
      {err && <span className="text-[10px] text-red-400 mt-1">{err}</span>}
    </span>
  );
}

function MediaLibraryModal({
  accept,
  current,
  onClose,
  onSelect,
}: {
  accept: "image" | "video" | "all";
  current: string;
  onClose: () => void;
  onSelect: (url: string) => void;
}) {
  const [items, setItems] = useState<MediaEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "image" | "video">(
    accept === "all" ? "all" : accept
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/zavi/media");
        const data = (await res.json()) as { items?: MediaEntry[] };
        if (active) setItems(data.items || []);
      } catch {
        if (active) setItems([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const visible = items.filter((m) => {
    if (accept !== "all" && m.type !== accept) return false;
    if (filter !== "all" && m.type !== filter) return false;
    if (query && !m.name.toLowerCase().includes(query.toLowerCase()) && !m.url.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2a2620] bg-[#13110d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#231f19] px-5 py-4">
          <h3 className="font-serif text-xl text-[#ece7dd]">Media library</h3>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg text-[#9a9182] hover:bg-[#1d1a15] hover:text-[#ece7dd] transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-[#231f19] px-5 py-3">
          <input
            type="text"
            value={query}
            placeholder="Search media…"
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 min-w-[180px] bg-[#15130f] border border-[#2a2620] rounded-lg px-3 py-2 text-sm text-[#ece7dd] placeholder-[#5c564b] focus:outline-none focus:border-[#c9a25e]"
          />
          {accept === "all" && (
            <div className="flex gap-1 rounded-lg border border-[#2a2620] p-1">
              {(["all", "image", "video"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-md px-3 py-1 text-[12px] font-medium capitalize transition-colors ${
                    filter === f
                      ? "bg-[#c9a25e] text-[#15130f]"
                      : "text-[#9a9182] hover:text-[#ece7dd]"
                  }`}
                >
                  {f === "all" ? "All" : f + "s"}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="overflow-y-auto p-5">
          {loading ? (
            <p className="text-sm text-[#7d766a] py-8 text-center">Loading media…</p>
          ) : visible.length === 0 ? (
            <p className="text-sm text-[#7d766a] py-8 text-center">No matching media found.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {visible.map((m) => (
                <button
                  key={m.url}
                  type="button"
                  onClick={() => onSelect(m.url)}
                  className={`group flex flex-col overflow-hidden rounded-lg border bg-[#15130f] text-left transition-colors ${
                    current === m.url
                      ? "border-[#c9a25e]"
                      : "border-[#2a2620] hover:border-[#c9a25e]/60"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0f0e0c]">
                    <MediaThumb url={m.url} type={m.type} />
                  </div>
                  <span className="truncate px-2.5 py-2 text-[11px] text-[#b9b0a0]">{m.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
