import { requireAdminApi } from "@/lib/auth";
import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};

const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported file type. Use PNG, JPEG, WebP, GIF, or SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be smaller than 4 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;

    // Optional Vercel Blob integration when configured
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blobRes = await fetch(
        `https://blob.vercel-storage.com/${encodeURIComponent(safeName)}`,
        {
          method: "PUT",
          headers: {
            authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
            "x-content-type": file.type,
            "x-add-random-suffix": "0",
          },
          body: buffer,
        }
      );
      if (blobRes.ok) {
        const blobData = await blobRes.json();
        return NextResponse.json({
          url: blobData.url,
          storage: "vercel-blob",
        });
      }
    }

    // Local filesystem storage (works in dev & self-hosted Node)
    try {
      const uploadsDir = path.join(process.cwd(), "uploads");
      await mkdir(uploadsDir, { recursive: true });
      await writeFile(path.join(uploadsDir, safeName), buffer);
      return NextResponse.json({
        url: `/api/uploads/${safeName}`,
        storage: "local",
      });
    } catch {
      // Read-only serverless fallback (e.g., Vercel without Blob token)
      if (buffer.length <= 900 * 1024) {
        const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;
        return NextResponse.json({
          url: dataUri,
          storage: "inline-data-uri",
        });
      }
      return NextResponse.json(
        {
          error:
            "Filesystem is read-only. Configure BLOB_READ_WRITE_TOKEN or upload an image under 900KB.",
        },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Image upload failed." },
      { status: 500 }
    );
  }
}
