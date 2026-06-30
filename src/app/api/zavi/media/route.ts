import { NextResponse } from "next/server";
import { readdir } from "fs/promises";
import path from "path";
import { getSessionFromCookies } from "@/lib/zaviAuth";
import { readContent } from "@/lib/content";

export interface MediaEntry {
  url: string;
  type: "image" | "video";
  name: string;
}

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"]);
const VIDEO_EXT = new Set([".mp4", ".webm", ".mov", ".ogv"]);

// Directories under /public to scan, mapped to their public URL prefix.
const SCAN_DIRS: { dir: string; urlPrefix: string }[] = [
  { dir: path.join("public", "assets", "img"), urlPrefix: "/assets/img" },
  { dir: path.join("public", "assets", "poster"), urlPrefix: "/assets/poster" },
  { dir: path.join("public", "assets", "video"), urlPrefix: "/assets/video" },
  { dir: path.join("public", "uploads"), urlPrefix: "/uploads" },
];

function prettyName(file: string): string {
  return file
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function classify(file: string): "image" | "video" | null {
  const ext = path.extname(file).toLowerCase();
  if (IMAGE_EXT.has(ext)) return "image";
  if (VIDEO_EXT.has(ext)) return "video";
  return null;
}

async function scanDir(dir: string, urlPrefix: string): Promise<MediaEntry[]> {
  const abs = path.join(process.cwd(), dir);
  try {
    const files = await readdir(abs);
    const out: MediaEntry[] = [];
    for (const file of files) {
      const type = classify(file);
      if (!type) continue;
      out.push({ url: `${urlPrefix}/${file}`, type, name: prettyName(file) });
    }
    return out;
  } catch {
    return [];
  }
}

export async function GET(): Promise<NextResponse> {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const byUrl = new Map<string, MediaEntry>();

  // 1. Filesystem assets + uploads.
  const scanned = await Promise.all(SCAN_DIRS.map((d) => scanDir(d.dir, d.urlPrefix)));
  for (const list of scanned) {
    for (const item of list) {
      if (!byUrl.has(item.url)) byUrl.set(item.url, item);
    }
  }

  // 2. Merge anything referenced in data.media (preferring its friendly name).
  try {
    const content = readContent();
    for (const m of content.media) {
      byUrl.set(m.url, { url: m.url, type: m.type, name: m.name });
    }
  } catch {
    // ignore — filesystem list is still useful
  }

  const items = Array.from(byUrl.values()).sort((a, b) => a.name.localeCompare(b.name));
  return NextResponse.json({ items });
}
