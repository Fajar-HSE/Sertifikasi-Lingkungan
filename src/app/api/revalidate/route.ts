import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

// Dipanggil webhook Sanity setiap ada konten terbit, diubah, atau dihapus.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: "SANITY_WEBHOOK_SECRET belum diatur" }, { status: 503 });
  const { isValidSignature } = await parseBody(req, secret);
  if (!isValidSignature) return Response.json({ error: "Tanda tangan tidak valid" }, { status: 401 });
  revalidateTag("sanity", { expire: 0 });
  return Response.json({ ok: true });
}
