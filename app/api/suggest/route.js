import { TESTS } from "../../../lib/config";
import { LANGS } from "../../../lib/i18n";

export async function POST(req) {
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return Response.json({ error: "ai_no_key" }, { status: 500 });

    const { symptoms, age, lang } = await req.json();
    const outLang = (LANGS.find((l) => l.code === lang) || LANGS[0]).ai;
    const text = String(symptoms || "").slice(0, 600).trim();
    if (text.length < 3) return Response.json({ error: "ai_short" }, { status: 400 });

    const catalog = TESTS.map((t) => `${t.id}: ${t.en}`).join("\n");
    const prompt = `You are the AI health assistant of Healthians Lab Haridwar. Patient age: ${age || "unknown"}.
Patient problem (may be in any language): """${text}"""

From ONLY the list below choose the 1 to 5 most suitable tests/packages (use ids only):
${catalog}

Return ONLY this JSON:
{"ids":["..."],"reason":"2-3 simple sentences explaining why these tests may help","note":"one short advice line"}
Rules: write "reason" and "note" in ${outLang}. Do not diagnose any disease and do not suggest medicines. Say that the patient should consult a doctor for proper treatment. If symptoms are serious (chest pain, breathlessness etc.) tell them to see a doctor/emergency immediately.`;

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
      }),
    });
    if (!res.ok) return Response.json({ error: "ai_fail" }, { status: 502 });

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "{}";
    const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
    const valid = new Set(TESTS.map((t) => t.id));
    const ids = (parsed.ids || []).filter((i) => valid.has(i)).slice(0, 5);
    return Response.json({ ids, reason: parsed.reason || "", note: parsed.note || "" });
  } catch (e) {
    return Response.json({ error: "ai_fail" }, { status: 500 });
  }
}
