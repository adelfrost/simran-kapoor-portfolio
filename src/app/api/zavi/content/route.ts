import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/zaviAuth";
import { readContent, writeContent, SiteData } from "@/lib/content";

// The top-level keys we expect to find on a valid SiteData payload.
const REQUIRED_KEYS: (keyof SiteData)[] = [
  "site",
  "nav",
  "hero",
  "ticker",
  "about",
  "expertise",
  "work",
  "films",
  "partnerships",
  "contact",
  "footer",
  "media",
  "pages",
];

export async function GET(): Promise<NextResponse> {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = readContent();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to read content" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest): Promise<NextResponse> {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as unknown;

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json({ error: "Body must be an object" }, { status: 400 });
    }

    const missing = REQUIRED_KEYS.filter((k) => !(k in (body as Record<string, unknown>)));
    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required keys: ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    writeContent(body as SiteData);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to write content" }, { status: 500 });
  }
}
