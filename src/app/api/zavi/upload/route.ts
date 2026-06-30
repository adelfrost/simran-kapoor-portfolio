import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getSessionFromCookies } from "@/lib/zaviAuth";

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

const VIDEO_TYPES: Record<string, string> = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

const MAX_IMAGE = 8 * 1024 * 1024; // 8MB
const MAX_VIDEO = 50 * 1024 * 1024; // 50MB

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.[^.]+$/, "") // strip extension
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "file";
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const mime = file.type;
    const isImage = mime in IMAGE_TYPES;
    const isVideo = mime in VIDEO_TYPES;

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Unsupported file type. Allowed: jpg, png, webp, gif, avif, mp4, webm, mov." },
        { status: 400 }
      );
    }

    const maxSize = isVideo ? MAX_VIDEO : MAX_IMAGE;
    if (file.size > maxSize) {
      const limit = isVideo ? "50MB" : "8MB";
      return NextResponse.json({ error: `File too large. Maximum ${limit}.` }, { status: 400 });
    }

    const ext = isImage ? IMAGE_TYPES[mime] : VIDEO_TYPES[mime];
    const safeName = `${slugify(file.name)}-${Date.now()}.${ext}`;

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(path.join(uploadsDir, safeName), buffer);

    return NextResponse.json({
      url: `/uploads/${safeName}`,
      type: isVideo ? "video" : "image",
      name: file.name,
    });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
