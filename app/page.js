"use client";
import { useEffect, useMemo, useState } from "react";
import { TESTS, WHATSAPP_NUMBER, LAB_NAME, AI_NUMBER_DISPLAY } from "../lib/config";
import { LANGS, DICT } from "../lib/i18n";

export default function Page() {
  const [lang, setLang] = useState("hi");
  const t = DICT[lang];
  const [f, setF] = useState({ name: "", age: "", mobile: "", address: "", landmark: "", date: "", slot: 0 });
  const [selected, setSelected] = useState([]);
  const [query, setQuery] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [ai, setAi] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [saving, setSaving] = useState(false);

  // पिछली चुनी हुई भाषा याद रखें
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved && DICT[saved]) setLang(saved);
    } catch (_) {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (_) {}
  }, [lang]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const tname = (x) => x[lang] || x.en;
  const shown = useMemo(
    () => TESTS.filter((x) => (x.hi + " " + x.en).toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  const today = new Date().toISOString().slice(0, 10);

  async function askAI() {
    setAiError(""); setAi(null); setAiLoading(true);
    try {
      const r = await fetch("/api/suggest", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms, age: f.age, lang }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "ai_fail");
      setAi(d);
    } catch (e) { setAiError(t[e.message] || t.ai_fail); }
    setAiLoading(false);
  }

  function validate() {
    const e = {};
    if (f.name.trim().length < 2) e.name = t.e_name;
    const a = Number(f.age); if (!a || a < 1 || a > 120) e.age = t.e_age;
    if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = t.e_mobile;
    if (f.address.trim().length < 8) e.address = t.e_address;
    if (!f.date) e.date = t.e_date;
    if (selected.length === 0) e.tests = t.e_tests;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const rs = (n) => "₹" + n.toLocaleString("en-IN");
  const picked = selected.map((id) => TESTS.find((x) => x.id === id));
  const allPriced = picked.length > 0 && picked.every((x) => x.price > 0);
  const total = picked.reduce((s, x) => s + (x.price || 0), 0);

  const message = () => {
    const names = picked.map((x) => "• " + tname(x) + (x.price > 0 ? " – " + rs(x.price) : "")).join("\n");
    return `*${t.w_title} – ${LAB_NAME}*\n` + (bookingId ? `*${t.w_id}:* ${bookingId}\n` : "") + "\n" +
      `*${t.w_name}:* ${f.name}\n*${t.w_age}:* ${f.age} ${t.w_years}\n*${t.w_mobile}:* ${f.mobile}\n` +
      `*${t.w_address}:* ${f.address}, Haridwar${f.landmark ? `\n*${t.w_landmark}:* ${f.landmark}` : ""}\n` +
      `*${t.w_date}:* ${f.date}\n*${t.w_time}:* ${t.slots[f.slot]}\n\n*${t.w_tests}:*\n${names}` +
      (allPriced ? `\n\n*${t.w_total}:* ${rs(total)}` : "");
  };
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(done ? message() : "")}`;

  async function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    const id = "HB" + Date.now().toString().slice(-7);
    setBookingId(id);
    setSaving(true);
    try { // Google Sheet में हमेशा English नाम सेव होते हैं ताकि रिकॉर्ड एक जैसा रहे
      await fetch("/api/book", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...f, slot: DICT.en.slots[f.slot], tests: picked.map((x) => x.en).join(", "), total: allPriced ? total : "" }),
      });
    } catch (_) {}
    setSaving(false);
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const Logo = () => (
    <img src="/logo.png" alt={LAB_NAME} className="logo" onError={(e) => { e.currentTarget.style.display = "none"; }} />
  );
  const AiStrip = () => (
    <a className="aistrip" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
      <span className="dot" />
      <span><b>{t.ai247}</b><br /><small>{t.ai247Sub}</small></span>
      <span className="ainum">📱 {AI_NUMBER_DISPLAY}<br /><small>{t.ai247Btn}</small></span>
    </a>
  );

  const LangBar = () => (
    <div className="langbar" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l.code} type="button" className={"lang " + (lang === l.code ? "on" : "")} onClick={() => setLang(l.code)}>{l.label}</button>
      ))}
    </div>
  );

  if (done)
    return (
      <>
        <header><Logo /><LangBar /><span className="badge">{t.readyBadge}</span><h1>{t.almost} ID: {bookingId}</h1><p>{t.readyP}</p></header>
        <main>
          <div className="card">
            <h2>{t.details}</h2>
            <div className="summary">{message().replace(/\*/g, "")}</div>
            <p className="small">{t.confirmNote}</p>
            <a className="btn wa" style={{ display: "block", textAlign: "center", textDecoration: "none", marginTop: 12 }}
               href={waLink} target="_blank" rel="noopener noreferrer">{t.waBtn}</a>
            <button className="btn" style={{ marginTop: 10, background: "#fff", color: "#0f766e", border: "1.5px solid #0f766e" }}
                    onClick={() => setDone(false)}>{t.edit}</button>
          </div>
        </main>
      </>
    );

  return (
    <>
      <header>
        <Logo />
        <LangBar />
        <span className="badge">{t.badge}</span>
        <h1>{LAB_NAME}</h1>
        <p>{t.sub}</p>
      </header>
      <main>
        <AiStrip />
        <form onSubmit={submit} noValidate>
          <div className="card">
            <h2>{t.s1}</h2>
            <label>{t.name}</label>
            <input value={f.name} onChange={set("name")} placeholder={t.namePh} autoComplete="name" />
            {errors.name && <div className="err">{errors.name}</div>}
            <div className="row">
              <div><label>{t.age}</label>
                <input type="number" inputMode="numeric" value={f.age} onChange={set("age")} placeholder="35" />
                {errors.age && <div className="err">{errors.age}</div>}</div>
              <div><label>{t.mobile}</label>
                <input type="tel" inputMode="numeric" maxLength={10} value={f.mobile}
                       onChange={(e) => setF({ ...f, mobile: e.target.value.replace(/\D/g, "") })} placeholder="98XXXXXXXX" autoComplete="tel" />
                {errors.mobile && <div className="err">{errors.mobile}</div>}</div>
            </div>
            <label>{t.address}</label>
            <textarea rows={3} value={f.address} onChange={set("address")} placeholder={t.addressPh} />
            {errors.address && <div className="err">{errors.address}</div>}
            <label>{t.landmark}</label>
            <input value={f.landmark} onChange={set("landmark")} placeholder={t.landmarkPh} />
            <div className="row">
              <div><label>{t.date}</label>
                <input type="date" min={today} value={f.date} onChange={set("date")} />
                {errors.date && <div className="err">{errors.date}</div>}</div>
              <div><label>{t.slot}</label>
                <select value={f.slot} onChange={(e) => setF({ ...f, slot: Number(e.target.value) })}>
                  {t.slots.map((s, i) => <option key={i} value={i}>{s}</option>)}</select></div>
            </div>
          </div>

          <div className="card">
            <h2>{t.s2}</h2>
            <p className="small" style={{ marginTop: 0 }}>{t.aiHint}</p>
            <textarea rows={3} value={symptoms} onChange={(e) => setSymptoms(e.target.value)} placeholder={t.aiPh} />
            <button type="button" className="btn orange" style={{ marginTop: 10 }} onClick={askAI}
                    disabled={aiLoading || symptoms.trim().length < 3}>{aiLoading ? t.aiLoading : t.aiBtn}</button>
            {aiError && <div className="err">{aiError}</div>}
            {ai && (
              <div className="ai">
                <div>{ai.reason}</div>
                <div className="chips">
                  {ai.ids.map((id) => {
                    const x = TESTS.find((y) => y.id === id);
                    return <button type="button" key={id} className={"chip " + (selected.includes(id) ? "on" : "")} onClick={() => toggle(id)}>
                      {selected.includes(id) ? "✓ " : "+ "}{tname(x)}{x.price > 0 ? " • " + rs(x.price) : ""}</button>;
                  })}
                </div>
                {ai.note && <div className="small">⚠️ {ai.note}</div>}
              </div>
            )}
          </div>

          <div className="card">
            <h2>{t.s3}</h2>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} />
            <div className="chips">
              {shown.map((x) => (
                <button type="button" key={x.id} className={"chip " + (x.type === "package" ? "pkg " : "") + (selected.includes(x.id) ? "on" : "")} onClick={() => toggle(x.id)}>
                  {tname(x)}{x.price > 0 ? " • " + rs(x.price) : ""}</button>
              ))}
            </div>
            {errors.tests && <div className="err">{errors.tests}</div>}
            <p className="small">{t.selected}: {selected.length}</p>
          </div>

          {allPriced && <p className="small" style={{ textAlign: "center" }}>{t.total}: <b>{rs(total)}</b></p>}
          <button className="btn" type="submit" disabled={saving}>{saving ? t.saving : t.submit}</button>
        </form>
        <footer className="foot">{LAB_NAME} • {t.ai247}: {AI_NUMBER_DISPLAY}</footer>
      </main>
    </>
  );
}
