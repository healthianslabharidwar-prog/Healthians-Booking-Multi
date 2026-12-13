export async function POST(req) {
  try {
    const url = process.env.SHEET_WEBHOOK_URL;
    if (!url) return Response.json({ ok: false, error: "SHEET_WEBHOOK_URL सेट नहीं है" }, { status: 200 });
    const b = await req.json();
    if (!/^[6-9]\d{9}$/.test(String(b.mobile || "")) || !b.name || !b.tests) {
      return Response.json({ ok: false }, { status: 400 });
    }
    const clean = (v, n = 300) => String(v ?? "").slice(0, n);
    const payload = {
      secret: process.env.SHEET_SECRET || "",
      id: clean(b.id, 20), name: clean(b.name, 80), age: clean(b.age, 3), mobile: clean(b.mobile, 10),
      address: clean(b.address), landmark: clean(b.landmark, 100), date: clean(b.date, 10),
      slot: clean(b.slot, 60), tests: clean(b.tests, 600), total: clean(b.total, 10),
    };
    await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false }, { status: 200 });
  }
}
