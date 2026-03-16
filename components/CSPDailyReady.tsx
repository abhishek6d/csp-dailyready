"use client";

import { useState, useEffect, useCallback } from "react";

/* ── Palette ── */
const C = {
  navy: "#0D1B3E", blue: "#2244A8", teal: "#00897B", orange: "#F57C00",
  green: "#2E7D32", greenLight: "#66BB6A", red: "#D32F2F", purple: "#7B1FA2",
  bg: "#F0F4F8", card: "#FFFFFF", dark: "#1E293B", med: "#64748B", light: "#94A3B8",
  border: "#E2E8F0",
};

/* ── Questions (from SBI CSP Visit checklist) ── */
const questions = [
  { id: 1, cat: "सूचना बोर्ड", catEn: "Notice Board", text: "क्या बैंक के मानक प्रारूप के अनुसार व्यापक सूचना बोर्ड प्रदर्शित है?", textEn: "Is the comprehensive notice board displayed as per Bank's standard format?", photo: true, weight: 1.5 },
  { id: 2, cat: "KYC दस्तावेज़", catEn: "KYC & Docs", text: "क्या CSP ऑपरेटर की नियुक्ति का दस्तावेज़ BC द्वारा विधिवत अनुमोदित रिकॉर्ड पर है?", textEn: "Is the document evidencing appointment of CSP duly approved by BC held on record?", photo: true, weight: 1.8 },
  { id: 3, cat: "सुरक्षा", catEn: "Security", text: "क्या कियोस्क अधिकृत व्यक्ति द्वारा संचालित हो रहा है जो KO/Sub-KO है?", textEn: "Is the Kiosk operated by the authorized person who is a KO/Sub-KO?", photo: false, weight: 2.0 },
  { id: 4, cat: "संचालन", catEn: "Operations", text: "क्या वॉइस प्रॉम्प्ट कार्यशील है?", textEn: "Is the voice prompt functional?", photo: false, weight: 1.2 },
  { id: 5, cat: "ग्राहक सेवा", catEn: "Customer Service", text: "क्या CSP अधिकृत स्थान से कार्यरत है?", textEn: "Is the CSP functioning from the authorised location?", photo: true, weight: 1.5 },
];

/* ── SVG Icon paths ── */
const iconPaths: Record<string, string> = {
  home: "M3 12l9-8 9 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  quiz: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2 M9 5a2 2 0 012-2h2a2 2 0 012 2v0a2 2 0 01-2 2h-2a2 2 0 01-2-2z M9 14l2 2 4-4",
  history: "M12 8v4l3 3 M3 12a9 9 0 1018 0 9 9 0 00-18 0",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8",
  camera: "M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z M12 17a4 4 0 100-8 4 4 0 000 8",
  check: "M20 6L9 17l-5-5",
  mic: "M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z M19 10v2a7 7 0 01-14 0v-2",
  arrow: "M5 12h14 M12 5l7 7-7 7",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  chart: "M18 20V10 M12 20V4 M6 20v-6",
  back: "M19 12H5 M12 19l-7-7 7-7",
  map: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 13a3 3 0 100-6 3 3 0 000 6z",
};

function Icon({ name, size = 20, color = C.med }: { name: string; size?: number; color?: string }) {
  const d = iconPaths[name] || "";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {d.split(" M").map((seg, i) => <path key={i} d={i === 0 ? seg : "M" + seg} />)}
    </svg>
  );
}

function CircleScore({ score, size = 120, stroke = 10, color }: { score: number; size?: number; stroke?: number; color?: string }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const c = color || (score >= 90 ? C.green : score >= 70 ? C.orange : C.red);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.border} strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.5s ease-out" }} />
      <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central"
        style={{ transform: "rotate(90deg)", transformOrigin: "center", fontSize: size * 0.28, fontWeight: 800, fill: c }}>
        {score}
      </text>
    </svg>
  );
}

/* ── Screens enum ── */
const S = { LOGIN: 0, HOME: 1, SELFIE: 2, QUIZ: 3, SCORE: 4, HISTORY: 5, ADMIN: 6 };

export default function CSPDailyReady() {
  const [screen, setScreen] = useState<number>(S.LOGIN);
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [phone, setPhone] = useState("98765 43210");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, "yes" | "no">>({});
  const [score, setScore] = useState(0);
  const [animScore, setAnimScore] = useState(0);
  const [streak] = useState(15);
  const [selfieDone, setSelfieDone] = useState(false);
  const [tab, setTab] = useState("home");
  const [showAdmin, setShowAdmin] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [waveHeights, setWaveHeights] = useState<number[]>([]);

  const isHi = lang === "hi";
  const t = (hi: string, en: string) => isHi ? hi : en;

  useEffect(() => {
    setIsMobile(window.innerWidth < 500);
    const onResize = () => setIsMobile(window.innerWidth < 500);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setWaveHeights(Array.from({ length: 24 }, () => 4 + Math.random() * 18));
  }, [qIdx]);

  useEffect(() => {
    if (screen === S.SCORE) {
      let s = 0;
      const timer = setInterval(() => {
        s += 2;
        if (s >= score) { clearInterval(timer); setAnimScore(score); }
        else setAnimScore(s);
      }, 25);
      return () => clearInterval(timer);
    }
  }, [screen, score]);

  const computeScore = useCallback(() => {
    let wSum = 0, wYes = 0;
    questions.forEach(q => { wSum += q.weight; if (answers[q.id] === "yes") wYes += q.weight; });
    return Math.round((wYes / wSum) * 100);
  }, [answers]);

  const goTo = (s: number, t2?: string) => {
    setScreen(s);
    setShowAdmin(false);
    if (t2) setTab(t2);
  };

  /* ── CSS Reset + Global Styles ── */
  const globalCSS = `
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body { font-family: 'Segoe UI', system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif; }
    input { font-family: inherit; }
    button { font-family: inherit; transition: transform 0.1s, opacity 0.15s; }
    button:active { transform: scale(0.97); opacity: 0.85; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .fade-in { animation: fadeIn 0.4s ease-out; }
    .pulse { animation: pulse 1.5s ease-in-out infinite; }
    ::-webkit-scrollbar { width: 0; background: transparent; }
  `;

  /* ── Shell (phone frame on desktop, fullscreen on mobile) ── */
  const Shell = ({ children, navBar = true }: { children: React.ReactNode; navBar?: boolean }) => {
    const inner = (
      <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: isMobile ? "100dvh" : 700, maxHeight: isMobile ? "100dvh" : 812, background: C.bg, overflow: "hidden" }}>
        {/* Status bar */}
        <div style={{ background: C.navy, padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "#fff", fontWeight: 600, flexShrink: 0 }}>
          <span>9:41</span>
          <span style={{ fontSize: 11, opacity: 0.7 }}>CSP DailyReady</span>
          <span style={{ fontSize: 10 }}>4G ●●●</span>
        </div>
        {/* Content */}
        <div className="fade-in" style={{ flex: 1, overflow: "auto", WebkitOverflowScrolling: "touch" }}>{children}</div>
        {/* Bottom nav */}
        {navBar && screen !== S.LOGIN && (
          <div style={{ display: "flex", justifyContent: "space-around", background: "#fff", borderTop: `1px solid ${C.border}`, padding: "8px 0 max(10px, env(safe-area-inset-bottom))", flexShrink: 0 }}>
            {([["home", "Home", "होम", S.HOME], ["quiz", "Quiz", "क्विज़", S.QUIZ], ["history", "History", "इतिहास", S.HISTORY], ["user", "Profile", "प्रोफ़ाइल", -1]] as [string, string, string, number][]).map(([icon, en, hi, s]) => (
              <button key={icon} onClick={() => { if (s >= 0) goTo(s, icon); setTab(icon); }}
                style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, opacity: tab === icon ? 1 : 0.4, padding: "4px 12px" }}>
                <Icon name={icon} size={22} color={tab === icon ? C.blue : C.med} />
                <span style={{ fontSize: 10, color: tab === icon ? C.blue : C.med, fontWeight: tab === icon ? 700 : 400 }}>{t(hi, en)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );

    if (isMobile) return inner;
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, background: `linear-gradient(135deg, ${C.navy} 0%, #1A237E 50%, ${C.navy} 100%)` }}>
        <div style={{ marginBottom: 14, textAlign: "center" }}>
          <h1 style={{ color: "#fff", fontSize: 18, fontWeight: 800, margin: "0 0 4px" }}>CSP DailyReady — Interactive Prototype</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0 }}>Click through the full app flow &bull; Toggle Hindi/English &bull; <a href="https://eko.in" style={{ color: C.orange }}>eko.in</a></p>
        </div>
        <div style={{ width: 390, borderRadius: 36, overflow: "hidden", boxShadow: "0 25px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.08)", background: C.bg }}>
          {inner}
        </div>
        {/* Screen nav (desktop only) */}
        <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
          {([["Login", S.LOGIN], ["Home", S.HOME], ["Selfie", S.SELFIE], ["Quiz", S.QUIZ], ["Score", S.SCORE], ["History", S.HISTORY]] as [string, number][]).map(([label, s]) => (
            <button key={label} onClick={() => { goTo(s, s === S.HOME ? "home" : s === S.HISTORY ? "history" : "quiz"); if (s === S.SCORE) { setScore(92); setAnimScore(0); setAnswers({ 1: "yes", 2: "yes", 3: "yes", 4: "no", 5: "yes" }); } }}
              style={{ padding: "5px 16px", borderRadius: 20, background: screen === s && !showAdmin ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontSize: 11, cursor: "pointer", fontWeight: screen === s ? 700 : 400 }}>
              {label}
            </button>
          ))}
          <button onClick={() => { setShowAdmin(true); setScreen(S.ADMIN); }}
            style={{ padding: "5px 16px", borderRadius: 20, background: showAdmin ? `${C.orange}40` : "rgba(255,255,255,0.05)", border: `1px solid ${C.orange}50`, color: C.orange, fontSize: 11, cursor: "pointer", fontWeight: showAdmin ? 700 : 400 }}>
            Admin
          </button>
        </div>
      </div>
    );
  };

  /* ═══════════════════ LOGIN ═══════════════════ */
  const LoginScreen = () => (
    <Shell navBar={false}>
      <div style={{ background: `linear-gradient(160deg, ${C.navy} 0%, ${C.blue} 100%)`, minHeight: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 28px" }}>
        <div style={{ width: 60, height: 60, borderRadius: 14, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
          <Icon name="shield" size={32} color="#fff" />
        </div>
        <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 800, margin: "0 0 2px", letterSpacing: -0.5 }}>CSP DailyReady</h1>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 32px" }}>{t("प्रतिदिन ऑडिट-तैयार रहें", "Be audit-ready every day")}</p>
        <div style={{ width: "100%", maxWidth: 300 }}>
          {/* Language toggle */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
            {(["hi", "en"] as const).map(l => (
              <button key={l} onClick={() => setLang(l)} style={{ padding: "7px 22px", borderRadius: 20, border: `1.5px solid ${lang === l ? "#fff" : "rgba(255,255,255,0.25)"}`, background: lang === l ? "rgba(255,255,255,0.15)" : "transparent", color: "#fff", fontSize: 13, fontWeight: lang === l ? 700 : 400, cursor: "pointer" }}>
                {l === "hi" ? "हिंदी" : "English"}
              </button>
            ))}
          </div>
          {!otpSent ? (<>
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder={t("मोबाइल नंबर", "Mobile number")}
              style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1.5px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: 17, outline: "none", boxSizing: "border-box", marginBottom: 12 }} />
            <button onClick={() => setOtpSent(true)} style={{ width: "100%", padding: "15px", borderRadius: 12, background: C.orange, color: "#fff", fontSize: 16, fontWeight: 700, border: "none", cursor: "pointer" }}>
              {t("OTP भेजें", "Send OTP")} →
            </button>
          </>) : (<>
            <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="● ● ● ● ● ●" maxLength={6}
              style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1.5px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: 22, outline: "none", boxSizing: "border-box", marginBottom: 12, letterSpacing: 10, textAlign: "center" }} />
            <button onClick={() => goTo(S.HOME, "home")} style={{ width: "100%", padding: "15px", borderRadius: 12, background: C.green, color: "#fff", fontSize: 16, fontWeight: 700, border: "none", cursor: "pointer" }}>
              {t("लॉगिन करें", "Login")} →
            </button>
            <button onClick={() => setOtpSent(false)} style={{ width: "100%", padding: "10px", background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer", marginTop: 8 }}>
              {t("नंबर बदलें", "Change number")}
            </button>
          </>)}
        </div>
        <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 11, marginTop: 40 }}>Eko India Financial Services &bull; eko.in</p>
      </div>
    </Shell>
  );

  /* ═══════════════════ HOME ═══════════════════ */
  const HomeScreen = () => (
    <Shell>
      <div style={{ padding: "16px 20px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <p style={{ margin: 0, fontSize: 13, color: C.med }}>{t("नमस्ते,", "Hello,")}</p>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: C.dark }}>Mohana Talagana</h2>
            <p style={{ margin: 0, fontSize: 11, color: C.light }}>CSP 62450001 &bull; Belagam Branch</p>
          </div>
          <button onClick={() => { setShowAdmin(true); setScreen(S.ADMIN); }}
            style={{ background: C.navy, border: "none", borderRadius: 10, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            <Icon name="grid" size={14} color="#fff" />
            <span style={{ color: "#fff", fontSize: 10, fontWeight: 600 }}>Admin</span>
          </button>
        </div>
        {/* Score Card */}
        <div style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.navy})`, borderRadius: 18, padding: "22px", display: "flex", alignItems: "center", gap: 20, marginBottom: 16 }}>
          <CircleScore score={92} size={96} stroke={8} color={C.greenLight} />
          <div>
            <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.55)" }}>{t("आज की तत्परता", "Today's Readiness")}</p>
            <p style={{ margin: "2px 0", fontSize: 30, fontWeight: 800, color: "#fff" }}>92%</p>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Icon name="star" size={14} color={C.orange} />
              <span style={{ fontSize: 12, color: C.orange, fontWeight: 700 }}>{streak} {t("दिन स्ट्रीक!", "Day Streak!")}</span>
            </div>
          </div>
        </div>
        {/* CTA */}
        <button onClick={() => { goTo(S.SELFIE, "quiz"); setSelfieDone(false); setQIdx(0); setAnswers({}); }}
          style={{ width: "100%", padding: "16px", borderRadius: 14, background: C.orange, color: "#fff", fontSize: 16, fontWeight: 800, border: "none", cursor: "pointer", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: `0 6px 20px ${C.orange}35`, letterSpacing: 0.3 }}>
          <Icon name="quiz" size={20} color="#fff" />
          {t("आज का क्विज़ शुरू करें", "Start Today's Quiz")} (5)
        </button>
        {/* Stats Row */}
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {[
            { l: t("इस महीने", "This Month"), v: "87%", c: C.green },
            { l: t("पेंडिंग", "Pending"), v: "2", c: C.red },
            { l: t("रैंक", "Rank"), v: "#3", c: C.blue },
          ].map(s => (
            <div key={s.l} style={{ flex: 1, background: "#fff", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: `1px solid ${C.border}` }}>
              <p style={{ margin: 0, fontSize: 10, color: C.med }}>{s.l}</p>
              <p style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 800, color: s.c }}>{s.v}</p>
            </div>
          ))}
        </div>
        {/* Recent */}
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.dark, margin: "0 0 10px" }}>{t("हाल की गतिविधि", "Recent Activity")}</h3>
        {[{ d: "15 Mar", s: 96, tier: "Excellent" }, { d: "14 Mar", s: 84, tier: "Good" }, { d: "13 Mar", s: 92, tier: "Excellent" }].map(r => (
          <div key={r.d} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "#fff", borderRadius: 12, marginBottom: 8, border: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: r.s >= 90 ? "#E8F5E9" : "#FFF3E0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="check" size={16} color={r.s >= 90 ? C.green : C.orange} />
              </div>
              <span style={{ fontSize: 14, color: C.dark, fontWeight: 600 }}>{r.d}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: r.s >= 90 ? C.green : C.orange }}>{r.s}</span>
              <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 10, background: r.s >= 90 ? "#E8F5E9" : "#FFF3E0", color: r.s >= 90 ? C.green : C.orange, fontWeight: 600 }}>{r.tier}</span>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );

  /* ═══════════════════ SELFIE ═══════════════════ */
  const SelfieScreen = () => (
    <Shell>
      <div style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={() => goTo(S.HOME, "home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}><Icon name="back" size={24} color={C.dark} /></button>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: C.dark }}>{t("सेल्फी सत्यापन", "Selfie Verification")}</h2>
        </div>
        {!selfieDone ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ background: "#1a1a2e", borderRadius: 18, height: 300, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, position: "relative", overflow: "hidden" }}>
              <div style={{ width: 150, height: 150, borderRadius: "50%", border: "3px dashed rgba(255,255,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="user" size={64} color="rgba(255,255,255,0.25)" />
              </div>
              <div className="pulse" style={{ position: "absolute", top: 16, right: 16, background: C.red, borderRadius: 20, padding: "4px 10px", fontSize: 10, color: "#fff", fontWeight: 700 }}>● REC</div>
              <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.6)", borderRadius: 8, padding: "5px 10px", fontSize: 10, color: "#fff", display: "flex", alignItems: "center", gap: 4 }}>
                <Icon name="map" size={11} color="#fff" /> 30.7192, 76.6990
              </div>
            </div>
            <button onClick={() => setSelfieDone(true)} style={{ padding: "14px 48px", borderRadius: 14, background: C.blue, color: "#fff", fontSize: 16, fontWeight: 700, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Icon name="camera" size={20} color="#fff" /> {t("सेल्फी लें", "Capture Selfie")}
            </button>
          </div>
        ) : (
          <div className="fade-in" style={{ textAlign: "center" }}>
            <div style={{ background: `linear-gradient(135deg, ${C.green}, ${C.teal})`, borderRadius: 18, height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 16, color: "#fff" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                <Icon name="check" size={32} color="#fff" />
              </div>
              <p style={{ fontSize: 18, fontWeight: 700, margin: "0 0 4px" }}>{t("सेल्फी कैप्चर हुई", "Selfie Captured!")}</p>
              <p style={{ fontSize: 11, opacity: 0.7, margin: 0 }}>16 Mar 2026 &bull; 9:42 AM &bull; 30.7192, 76.6990</p>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: C.dark, marginBottom: 14 }}>{t("क्या CSP आउटलेट खुला है?", "Is the CSP outlet open & functioning?")}</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => goTo(S.QUIZ, "quiz")} style={{ flex: 1, padding: "14px", borderRadius: 12, background: C.green, color: "#fff", fontSize: 16, fontWeight: 700, border: "none", cursor: "pointer" }}>
                {t("हाँ", "Yes")} ✓
              </button>
              <button style={{ flex: 1, padding: "14px", borderRadius: 12, background: "#fff", color: C.red, fontSize: 16, fontWeight: 700, border: `2px solid ${C.red}`, cursor: "pointer" }}>
                {t("नहीं", "No")} ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );

  /* ═══════════════════ QUIZ ═══════════════════ */
  const QuizScreen = () => {
    const q = questions[qIdx];
    const progress = ((qIdx + 1) / questions.length) * 100;
    const answered = answers[q.id] !== undefined;
    return (
      <Shell>
        <div style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <button onClick={() => qIdx > 0 ? setQIdx(qIdx - 1) : goTo(S.SELFIE, "quiz")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <Icon name="back" size={24} color={C.dark} />
            </button>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>{t(`प्रश्न ${qIdx + 1} / ${questions.length}`, `Question ${qIdx + 1} of ${questions.length}`)}</span>
            <button onClick={() => setLang(isHi ? "en" : "hi")} style={{ background: `${C.purple}12`, border: "none", borderRadius: 8, padding: "5px 12px", cursor: "pointer", fontSize: 12, color: C.purple, fontWeight: 700 }}>
              {isHi ? "EN" : "हि"}
            </button>
          </div>
          {/* Progress */}
          <div style={{ height: 6, background: C.border, borderRadius: 3, marginBottom: 16, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${C.green}, ${C.teal})`, borderRadius: 3, transition: "width 0.4s ease" }} />
          </div>
          {/* Category */}
          <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 20, background: C.blue, color: "#fff", fontSize: 12, fontWeight: 600, marginBottom: 12 }}>
            {t(q.cat, q.catEn)}
          </span>
          {/* Voice indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: `${C.purple}08`, borderRadius: 12, marginBottom: 16, border: `1px solid ${C.purple}15` }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.purple, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon name="mic" size={14} color="#fff" />
            </div>
            <div style={{ display: "flex", gap: 2, alignItems: "center", flex: 1 }}>
              {waveHeights.map((h, i) => <div key={i} style={{ width: 3, height: h, background: C.purple, borderRadius: 2, opacity: 0.4 + Math.random() * 0.6 }} />)}
            </div>
            <span style={{ fontSize: 10, color: C.purple, fontWeight: 600, flexShrink: 0 }}>{t("सुन रहा है...", "Listening...")}</span>
          </div>
          {/* Question */}
          <p style={{ fontSize: 18, fontWeight: 700, color: C.dark, lineHeight: 1.55, marginBottom: 22 }}>
            {t(q.text, q.textEn)}
          </p>
          {/* Answer buttons */}
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <button onClick={() => setAnswers({ ...answers, [q.id]: "yes" })}
              style={{ flex: 1, padding: "16px", borderRadius: 14, background: answers[q.id] === "yes" ? C.green : "#fff", color: answers[q.id] === "yes" ? "#fff" : C.green, fontSize: 17, fontWeight: 800, border: `2.5px solid ${C.green}`, cursor: "pointer", transition: "all 0.2s" }}>
              {t("हाँ", "Yes")} ✓
            </button>
            <button onClick={() => setAnswers({ ...answers, [q.id]: "no" })}
              style={{ flex: 1, padding: "16px", borderRadius: 14, background: answers[q.id] === "no" ? C.red : "#fff", color: answers[q.id] === "no" ? "#fff" : C.red, fontSize: 17, fontWeight: 800, border: `2.5px solid ${C.red}`, cursor: "pointer", transition: "all 0.2s" }}>
              {t("नहीं", "No")} ✕
            </button>
          </div>
          {/* Photo */}
          {q.photo && answered && (
            <div style={{ border: `2px dashed ${C.border}`, borderRadius: 14, padding: "24px", textAlign: "center", marginBottom: 16, background: "#fff" }}>
              <Icon name="camera" size={28} color={C.light} />
              <p style={{ fontSize: 13, color: C.med, margin: "8px 0 0" }}>{t("फ़ोटो प्रमाण अपलोड करें (वैकल्पिक)", "Upload photo evidence (optional)")}</p>
            </div>
          )}
          {/* No remark */}
          {answers[q.id] === "no" && (
            <div className="fade-in" style={{ marginBottom: 16 }}>
              <textarea placeholder={t("कारण बताएं...", "Enter remark...")} rows={2}
                style={{ width: "100%", padding: "12px", borderRadius: 12, border: `1.5px solid ${C.red}30`, fontSize: 14, outline: "none", resize: "none", boxSizing: "border-box", background: "#FFF5F5" }} />
            </div>
          )}
          {/* Next */}
          {answered && (
            <button className="fade-in" onClick={() => {
              if (qIdx < questions.length - 1) setQIdx(qIdx + 1);
              else { const s = computeScore(); setScore(s); setAnimScore(0); goTo(S.SCORE, "quiz"); }
            }} style={{ width: "100%", padding: "16px", borderRadius: 14, background: C.orange, color: "#fff", fontSize: 16, fontWeight: 700, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: `0 4px 16px ${C.orange}30` }}>
              {qIdx < questions.length - 1 ? t("अगला प्रश्न →", "Next Question →") : t("स्कोर देखें →", "View Score →")}
            </button>
          )}
        </div>
      </Shell>
    );
  };

  /* ═══════════════════ SCORE ═══════════════════ */
  const ScoreScreen = () => {
    const tier = score >= 90 ? "Excellent" : score >= 70 ? "Good" : "Needs Attention";
    const tierHi = score >= 90 ? "उत्कृष्ट" : score >= 70 ? "अच्छा" : "ध्यान दें";
    const tierColor = score >= 90 ? C.green : score >= 70 ? C.orange : C.red;
    return (
      <Shell>
        <div style={{ padding: "16px 20px", textAlign: "center" }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: C.dark, margin: "0 0 20px" }}>{t("क्विज़ पूर्ण!", "Quiz Complete!")}</h2>
          <CircleScore score={animScore} size={160} stroke={14} />
          <p style={{ fontSize: 22, fontWeight: 800, color: tierColor, margin: "14px 0 2px" }}>{t(tierHi, tier)}</p>
          <p style={{ fontSize: 13, color: C.med, margin: "0 0 20px" }}>🔥 {streak + 1} {t("दिन स्ट्रीक!", "Day Streak!")}</p>
          {/* Breakdown */}
          <div style={{ textAlign: "left" }}>
            {questions.map(q => (
              <div key={q.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#fff", borderRadius: 10, marginBottom: 6, border: `1px solid ${C.border}` }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: answers[q.id] === "yes" ? "#E8F5E9" : "#FFEBEE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={answers[q.id] === "yes" ? "check" : "back"} size={14} color={answers[q.id] === "yes" ? C.green : C.red} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 10, color: C.med }}>{t(q.cat, q.catEn)}</span>
                  <p style={{ fontSize: 12, color: C.dark, margin: "2px 0 0", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t(q.text, q.textEn)}</p>
                </div>
                <span style={{ padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, background: answers[q.id] === "yes" ? "#E8F5E9" : "#FFEBEE", color: answers[q.id] === "yes" ? C.green : C.red, flexShrink: 0 }}>
                  {answers[q.id] === "yes" ? t("हाँ", "Yes") : t("नहीं", "No")}
                </span>
              </div>
            ))}
          </div>
          <button onClick={() => goTo(S.HOME, "home")}
            style={{ width: "100%", padding: "16px", borderRadius: 14, background: C.blue, color: "#fff", fontSize: 16, fontWeight: 700, border: "none", cursor: "pointer", marginTop: 16 }}>
            {t("होम पर जाएं", "Back to Home")}
          </button>
        </div>
      </Shell>
    );
  };

  /* ═══════════════════ HISTORY ═══════════════════ */
  const HistoryScreen = () => (
    <Shell>
      <div style={{ padding: "16px 20px" }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dark, margin: "0 0 16px" }}>{t("इतिहास", "History")}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 16 }}>
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(d => <div key={d} style={{ fontSize: 9, textAlign: "center", color: C.light, fontWeight: 600, padding: 2 }}>{d}</div>)}
          {Array.from({ length: 31 }).map((_, i) => {
            const hasQ = i < 16 && Math.random() > 0.12;
            const sc = hasQ ? 65 + Math.floor(Math.random() * 35) : 0;
            return <div key={i} style={{ aspectRatio: "1", borderRadius: 6, background: !hasQ ? "#E8EDF3" : sc >= 90 ? "#C8E6C9" : sc >= 70 ? "#FFF3E0" : "#FFCDD2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: !hasQ ? C.light : C.dark }}>{i + 1}</div>;
          })}
        </div>
        <div style={{ background: "#fff", borderRadius: 14, padding: "16px", border: `1px solid ${C.border}`, marginBottom: 16 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: C.dark, margin: "0 0 10px" }}>{t("30-दिन का रुझान", "30-Day Trend")}</p>
          <div style={{ display: "flex", alignItems: "end", gap: 3, height: 80 }}>
            {Array.from({ length: 30 }).map((_, i) => {
              const h = 25 + Math.random() * 55;
              return <div key={i} style={{ flex: 1, height: `${h}%`, background: h > 65 ? `${C.green}60` : `${C.orange}60`, borderRadius: 2, transition: "height 0.3s" }} />;
            })}
          </div>
        </div>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.dark, margin: "0 0 8px" }}>{t("हाल के क्विज़", "Recent Quizzes")}</h3>
        {[{ d: "16 Mar", s: 92 }, { d: "15 Mar", s: 96 }, { d: "14 Mar", s: 84 }, { d: "13 Mar", s: 88 }, { d: "12 Mar", s: 100 }].map(r => (
          <div key={r.d} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "#fff", borderRadius: 10, marginBottom: 6, border: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>{r.d}</span>
            <span style={{ fontSize: 17, fontWeight: 800, color: r.s >= 90 ? C.green : C.orange }}>{r.s}%</span>
          </div>
        ))}
      </div>
    </Shell>
  );

  /* ═══════════════════ ADMIN ═══════════════════ */
  const AdminScreen = () => (
    <Shell>
      <div style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: C.dark }}>{t("एडमिन डैशबोर्ड", "Admin Dashboard")}</h2>
          <button onClick={() => goTo(S.HOME, "home")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: C.blue, fontWeight: 700 }}>CSP View ›</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
          {[
            { l: "Total CSPs", v: "247", c: C.blue, ic: "user" },
            { l: "Avg Score", v: "84%", c: C.green, ic: "chart" },
            { l: "Non-Compliant", v: "12", c: C.red, ic: "shield" },
            { l: "Completion", v: "91%", c: C.teal, ic: "check" },
          ].map(k => (
            <div key={k.l} style={{ background: "#fff", borderRadius: 14, padding: "16px", border: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: `${k.c}12`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={k.ic} size={13} color={k.c} /></div>
                <span style={{ fontSize: 10, color: C.med }}>{k.l}</span>
              </div>
              <p style={{ margin: 0, fontSize: 26, fontWeight: 800, color: k.c }}>{k.v}</p>
            </div>
          ))}
        </div>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.dark, margin: "0 0 10px" }}>Active Alerts</h3>
        {[
          { csp: "CSP 61560001", issue: "3 days no quiz completed", sev: "HIGH", sc: C.red },
          { csp: "CSP 62450001", issue: "KYC documents non-compliant", sev: "MED", sc: C.orange },
          { csp: "CSP 1A74W015", issue: "Score dropped below 50%", sev: "HIGH", sc: C.red },
        ].map(a => (
          <div key={a.csp} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "#fff", borderRadius: 10, marginBottom: 8, border: `1px solid ${C.border}` }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>{a.csp}</span>
              <p style={{ fontSize: 11, color: C.med, margin: "2px 0 0" }}>{a.issue}</p>
            </div>
            <span style={{ padding: "4px 12px", borderRadius: 8, fontSize: 10, fontWeight: 800, background: a.sc, color: "#fff" }}>{a.sev}</span>
          </div>
        ))}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.dark, margin: "16px 0 10px" }}>CSP Leaderboard</h3>
        {[
          { n: "Mohana T.", id: "62450001", s: 92, st: 15 },
          { n: "Savita S.", id: "61560012", s: 88, st: 22 },
          { n: "Kavita S.", id: "61560001", s: 76, st: 3 },
          { n: "Harish S.", id: "61560011", s: 45, st: 0 },
        ].map((c, i) => (
          <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#fff", borderRadius: 10, marginBottom: 6, border: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: i === 0 ? C.orange : C.light, width: 20 }}>#{i + 1}</span>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>{c.n}</span>
              <p style={{ fontSize: 10, color: C.light, margin: "1px 0 0" }}>{c.id} &bull; {c.st}d streak</p>
            </div>
            <span style={{ fontSize: 18, fontWeight: 800, color: c.s >= 90 ? C.green : c.s >= 70 ? C.orange : C.red }}>{c.s}%</span>
          </div>
        ))}
      </div>
    </Shell>
  );

  /* ═══════════════════ RENDER ═══════════════════ */
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: globalCSS }} />
      {showAdmin ? <AdminScreen /> :
        screen === S.LOGIN ? <LoginScreen /> :
        screen === S.HOME ? <HomeScreen /> :
        screen === S.SELFIE ? <SelfieScreen /> :
        screen === S.QUIZ ? <QuizScreen /> :
        screen === S.SCORE ? <ScoreScreen /> :
        screen === S.HISTORY ? <HistoryScreen /> :
        <HomeScreen />
      }
    </>
  );
}
