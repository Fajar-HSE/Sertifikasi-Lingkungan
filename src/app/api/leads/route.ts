// Meneruskan prospek ke LEAD_WEBHOOK_URL (n8n, Google Apps Script, CRM, dsb).
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const nama = String(body?.nama ?? "").trim().slice(0, 120);
  const wa = String(body?.wa ?? "").replace(/[^\d+]/g, "").slice(0, 18);
  if (!nama || wa.length < 9 || body?.setuju !== true) return Response.json({ error: "Data tidak lengkap" }, { status: 400 });

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return Response.json({ error: "Penyimpanan belum diatur" }, { status: 503 });

  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ nama, wa, email: String(body.email ?? "").slice(0, 160), sumber: String(body.sumber ?? "").slice(0, 120), setuju: true }),
  });
  return res.ok ? Response.json({ ok: true }) : Response.json({ error: "Gagal meneruskan" }, { status: 502 });
}
