import { useState } from "react";

/* ══════════ SHARED ROOM VISUALS ══════════ */
function Room({ v = "living", style }) {
  const S = { display: "block", width: "100%", height: "100%" };
  const R = {
    doorway: (
      <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" style={S}>
        <defs>
          <linearGradient id="a1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#3A3129"/><stop offset="100%" stopColor="#231D17"/></linearGradient>
          <linearGradient id="a2" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stopColor="#F2DCAC"/><stop offset="55%" stopColor="#D9B575"/><stop offset="100%" stopColor="#A8834A"/></linearGradient>
          <linearGradient id="a3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8B6B45"/><stop offset="100%" stopColor="#493527"/></linearGradient>
          <linearGradient id="a4" x1="0.5" y1="0" x2="0.5" y2="1"><stop offset="0%" stopColor="#E8C88E" stopOpacity="0.55"/><stop offset="100%" stopColor="#E8C88E" stopOpacity="0"/></linearGradient>
        </defs>
        <rect width="800" height="1000" fill="url(#a1)"/><rect y="720" width="800" height="280" fill="url(#a3)"/>
        <rect x="250" y="120" width="330" height="640" fill="#191410"/><rect x="262" y="132" width="306" height="628" fill="url(#a2)"/>
        <path d="M250 120 L178 166 L178 802 L250 760 Z" fill="#2E261E" stroke="#4A3E30" strokeWidth="2"/>
        <path d="M262 760 L568 760 L722 1000 L118 1000 Z" fill="url(#a4)"/>
        <rect x="300" y="380" width="120" height="180" fill="#C4A06A" opacity="0.35"/>
        <rect x="450" y="300" width="90" height="260" fill="#B8945E" opacity="0.28"/>
        <circle cx="510" cy="230" r="34" fill="#F3E2BC" opacity="0.45"/>
        <rect x="262" y="748" width="306" height="3" fill="#B08D45" opacity="0.6"/>
      </svg>),
    living: (
      <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" style={S}>
        <defs>
          <linearGradient id="b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E9DFCC"/><stop offset="100%" stopColor="#CBB99C"/></linearGradient>
          <linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FCF1D8"/><stop offset="100%" stopColor="#E5C994"/></linearGradient>
        </defs>
        <rect width="800" height="640" fill="url(#b1)"/><rect y="470" width="800" height="170" fill="#9C7E58"/>
        <rect x="440" y="70" width="290" height="330" fill="#3A3129"/><rect x="452" y="82" width="266" height="306" fill="url(#b2)"/>
        <rect x="583" y="82" width="4" height="306" fill="#3A3129"/><rect x="452" y="230" width="266" height="4" fill="#3A3129"/>
        <path d="M452 470 L718 470 L790 640 L378 640 Z" fill="#F5E3C0" opacity="0.35"/>
        <rect x="80" y="330" width="330" height="140" fill="#C4B7A0"/><rect x="80" y="300" width="330" height="50" fill="#C9BBA1"/>
        <rect x="95" y="470" width="18" height="40" fill="#6B4F33"/><rect x="377" y="470" width="18" height="40" fill="#6B4F33"/>
        <rect x="110" y="312" width="70" height="60" fill="#8B7355" opacity="0.5"/><rect x="195" y="312" width="70" height="60" fill="#A89070" opacity="0.5"/>
        <rect x="700" y="230" width="5" height="240" fill="#B08D45"/><path d="M672 230 L733 230 L718 190 L687 190 Z" fill="#C9A45E"/>
        <ellipse cx="330" cy="545" rx="230" ry="52" fill="#8B5A3C" opacity="0.4"/>
        <rect x="130" y="120" width="150" height="120" fill="#3A3129"/><rect x="140" y="130" width="130" height="100" fill="#C9B392"/>
      </svg>),
    bedroom: (
      <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" style={S}>
        <defs>
          <linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2E3830"/><stop offset="100%" stopColor="#1B231D"/></linearGradient>
          <linearGradient id="c2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#DAE6EA"/><stop offset="100%" stopColor="#9FB4BC"/></linearGradient>
        </defs>
        <rect width="800" height="640" fill="url(#c1)"/><rect y="500" width="800" height="140" fill="#3E332A"/>
        <rect x="60" y="80" width="230" height="300" fill="#161C17"/><rect x="72" y="92" width="206" height="276" fill="url(#c2)" opacity="0.78"/>
        <rect x="173" y="92" width="3" height="276" fill="#161C17"/>
        <rect x="330" y="300" width="400" height="200" fill="#C4B9A4"/><rect x="330" y="270" width="400" height="45" fill="#D6CCB8"/>
        <rect x="330" y="150" width="400" height="130" fill="#5A4A38"/><rect x="342" y="162" width="376" height="106" fill="#6B5943"/>
        <rect x="360" y="255" width="150" height="55" fill="#EDE6D8"/><rect x="540" y="255" width="150" height="55" fill="#EDE6D8"/>
        <rect x="330" y="420" width="400" height="60" fill="#3B5E45" opacity="0.7"/>
        <rect x="250" y="380" width="70" height="120" fill="#4A3E30"/><rect x="278" y="330" width="4" height="50" fill="#B08D45"/>
        <path d="M262 330 L298 330 L292 302 L268 302 Z" fill="#C9A45E"/><circle cx="280" cy="316" r="26" fill="#E8C88E" opacity="0.25"/>
        <ellipse cx="180" cy="560" rx="180" ry="40" fill="#C8DCE4" opacity="0.18"/>
      </svg>),
    kitchen: (
      <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" style={S}>
        <defs>
          <linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F0E8D7"/><stop offset="100%" stopColor="#D5C7AE"/></linearGradient>
          <linearGradient id="d2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F7F3EA"/><stop offset="100%" stopColor="#DDD5C6"/></linearGradient>
        </defs>
        <rect width="800" height="640" fill="url(#d1)"/><rect y="500" width="800" height="140" fill="#A8875D"/>
        <rect x="40" y="60" width="330" height="180" fill="#9C7A4E"/>
        {[...Array(11)].map((_,i)=><rect key={i} x={50+i*30} y="70" width="14" height="160" fill="#B08D5E"/>)}
        <rect x="180" y="330" width="440" height="30" fill="url(#d2)"/><rect x="200" y="360" width="400" height="140" fill="#3B5E45"/>
        {[...Array(4)].map((_,i)=><rect key={i} x={225+i*95} y="380" width="70" height="100" fill="#456B50"/>)}
        {[280,400,520].map((x,i)=>(<g key={i}><rect x={x} y="60" width="3" height="130" fill="#B08D45"/>
          <path d={`M${x-26} 190 L${x+29} 190 L${x+20} 240 L${x-17} 240 Z`} fill="#C9A45E"/>
          <ellipse cx={x+1.5} cy="248" rx="20" ry="7" fill="#F3E2BC" opacity="0.7"/></g>))}
        <rect x="420" y="240" width="340" height="90" fill="#E4DACA"/>
        {[...Array(9)].map((_,i)=><rect key={i} x={425+i*38} y="245" width="34" height="38" fill="#EEE5D5"/>)}
        <rect x="430" y="60" width="180" height="170" fill="#2E2A22"/><rect x="440" y="70" width="160" height="150" fill="#F6E9CC"/>
      </svg>),
    studio: (
      <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" style={S}>
        <defs><linearGradient id="e1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E7DDCA"/><stop offset="100%" stopColor="#C7B79C"/></linearGradient></defs>
        <rect width="800" height="640" fill="url(#e1)"/><rect y="480" width="800" height="160" fill="#95784F"/>
        <rect x="40" y="50" width="200" height="400" fill="#332C22"/><rect x="52" y="62" width="176" height="376" fill="#FBF0D8"/>
        <rect x="138" y="62" width="4" height="376" fill="#332C22"/><rect x="52" y="248" width="176" height="4" fill="#332C22"/>
        <path d="M52 480 L228 480 L340 640 L0 640 Z" fill="#FBF0D8" opacity="0.4"/>
        <rect x="480" y="330" width="290" height="150" fill="#BFB19A"/><rect x="480" y="300" width="290" height="42" fill="#D2C6B1"/>
        <path d="M446 40 Q470 240 446 480 L410 480 Q392 240 410 40 Z" fill="#EDE6D8" opacity="0.85"/>
        <rect x="270" y="360" width="150" height="12" fill="#8B6B45"/><rect x="282" y="372" width="8" height="108" fill="#6B5238"/>
        <rect x="400" y="372" width="8" height="108" fill="#6B5238"/>
        <rect x="150" y="420" width="44" height="60" fill="#8B5A3C"/>
        <path d="M172 420 Q140 360 158 320 Q178 356 172 420" fill="#3B5E45"/>
      </svg>),
  };
  return <div style={{ overflow: "hidden", ...style }}>{R[v]}</div>;
}

/* ══════════════════════════════════════════
   DIRECTION A — EDITORIAL LUXURY
   Masthead energy. Type as image. Overlap.
   Dramatic scale. Dense, confident, cinematic.
   ══════════════════════════════════════════ */
const A = {
  ink: "#0F0C09", paper: "#F4EFE4", brass: "#B08D45",
  wine: "#5A1F28", rule: "#C9BEA9", mute: "#7A6E5C",
};
const AD = "'Playfair Display', Georgia, serif";
const ABody = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const AMono = "'Courier New', monospace";

function DirA({ m }) {
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: A.paper, fontFamily: ABody, minHeight: "100%" }}>
      {/* MASTHEAD */}
      <div style={{ borderBottom: `2px solid ${A.ink}`, padding: m ? "14px 18px" : "18px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: AD, fontSize: m ? 22 : 30, fontWeight: 900, letterSpacing: "-0.02em", color: A.ink }}>
          PROMPTED<span style={{ color: A.brass }}>.</span></div>
        {!m && <div style={{ display: "flex", gap: 26 }}>
          {["THE METHOD", "LIBRARY", "STUDIO", "STORIES"].map(t => (
            <span key={t} style={{ fontFamily: ABody, fontSize: 10.5, fontWeight: 700, letterSpacing: "0.18em", color: A.ink }}>{t}</span>))}
        </div>}
        <div style={{ fontFamily: AMono, fontSize: m ? 8.5 : 9.5, letterSpacing: "0.16em", color: A.mute }}>ISSUE 01 · 2026</div>
      </div>

      {/* HERO — type over image, overlapping */}
      <div style={{ position: "relative", padding: m ? "0" : "0 40px", marginTop: m ? 0 : 0 }}>
        <div style={{ position: "relative", height: m ? 470 : 620, overflow: "hidden" }}>
          <Room v="doorway" style={{ width: "100%", height: "100%" }} />
          <div style={{ position: "absolute", inset: 0, background: m
            ? "linear-gradient(180deg,rgba(15,12,9,0.35),rgba(15,12,9,0.85))"
            : "linear-gradient(90deg,rgba(15,12,9,0.7),rgba(15,12,9,0.15) 60%,transparent)" }} />
        </div>
        {/* Overlapping type block */}
        <div style={{ position: "absolute", left: m ? 18 : 74, right: m ? 18 : "auto",
          bottom: m ? 26 : -60, maxWidth: m ? "none" : 720, zIndex: 5 }}>
          <div style={{ background: m ? "transparent" : A.paper, padding: m ? 0 : "34px 40px 30px",
            borderTop: m ? "none" : `3px solid ${A.brass}` }}>
            <div style={{ fontFamily: ABody, fontSize: m ? 9 : 10, fontWeight: 700, letterSpacing: "0.26em",
              color: m ? A.brass : A.wine, marginBottom: m ? 14 : 18 }}>AI HOME DESIGN — FOR THE REST OF US</div>
            <h1 style={{ fontFamily: AD, fontSize: m ? 44 : 76, fontWeight: 900, lineHeight: 0.92,
              letterSpacing: "-0.035em", color: m ? A.paper : A.ink, margin: 0 }}>
              You already<br/>know what<br/>you want it to<br/>
              <span style={{ fontStyle: "italic", fontWeight: 400, color: A.brass }}>feel like.</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Subhead + CTA bar */}
      <div style={{ padding: m ? "26px 18px 0" : "104px 114px 0", display: "flex",
        gap: m ? 20 : 46, alignItems: m ? "flex-start" : "flex-end", flexDirection: m ? "column" : "row" }}>
        <p style={{ fontFamily: ABody, fontSize: m ? 14.5 : 16, lineHeight: 1.62, color: A.ink,
          maxWidth: 420, margin: 0 }}>
          Now you can see it. PROMPTED. teaches you to design any room in your home using AI —
          no designer, no renovation budget, no permission required.</p>
        <div style={{ display: "flex", gap: 18, alignItems: "center", flexShrink: 0 }}>
          <div onMouseEnter={() => setHov("cta")} onMouseLeave={() => setHov(null)}
            style={{ fontFamily: ABody, fontSize: 10.5, fontWeight: 700, letterSpacing: "0.2em",
              padding: "16px 30px", background: hov === "cta" ? A.wine : A.ink, color: A.paper,
              cursor: "pointer", transition: "background 240ms" }}>SEE WHAT'S POSSIBLE</div>
          <span style={{ fontFamily: AD, fontSize: 15, fontStyle: "italic", color: A.ink,
            borderBottom: `1px solid ${A.brass}`, paddingBottom: 3 }}>Read the method</span>
        </div>
      </div>

      {/* RULE + FOLIO */}
      <div style={{ padding: m ? "34px 18px 0" : "72px 40px 0" }}>
        <div style={{ borderTop: `1px solid ${A.rule}`, paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: AMono, fontSize: 9, letterSpacing: "0.18em", color: A.mute }}>I. THE METHOD</span>
          <span style={{ fontFamily: AMono, fontSize: 9, letterSpacing: "0.18em", color: A.mute }}>001</span>
        </div>
      </div>

      {/* DEMO — editorial spread, dramatic drop cap */}
      <div style={{ padding: m ? "30px 18px 0" : "50px 40px 0" }}>
        <h2 style={{ fontFamily: AD, fontSize: m ? 32 : 54, fontWeight: 900, lineHeight: 1.0,
          letterSpacing: "-0.03em", color: A.ink, margin: "0 0 22px", maxWidth: 780 }}>
          Describe how you want<br/>one room to <span style={{ fontStyle: "italic", fontWeight: 400 }}>feel.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1.15fr 1fr", gap: m ? 24 : 44, alignItems: "start" }}>
          <div style={{ position: "relative" }}>
            <div style={{ overflow: "hidden", aspectRatio: "4/3" }}>
              <Room v="living" style={{ width: "100%", height: "100%" }} /></div>
            <div style={{ position: "absolute", bottom: -1, left: 0, background: A.paper,
              padding: "10px 16px 8px", borderTop: `2px solid ${A.brass}` }}>
              <span style={{ fontFamily: AMono, fontSize: 9, letterSpacing: "0.14em", color: A.ink }}>
                GENERATED IN 11 SECONDS</span></div>
          </div>
          <div>
            <div style={{ fontFamily: ABody, fontSize: 9.5, fontWeight: 700, letterSpacing: "0.22em",
              color: A.wine, marginBottom: 14 }}>THE PROMPT THAT MADE IT</div>
            {[["SUBJECT","A primary living room, 14ft ceilings"],
              ["STYLE","warm transitional, Japandi restraint"],
              ["MATERIALS","white oak, unlacquered brass, bouclé"],
              ["LIGHTING","late afternoon, low and directional"],
              ["CAMERA","wide architectural, slight upward angle"],
              ["QUALITY","hyperrealistic, 8K, editorial"]].map(([k,v],i) => (
              <div key={k} style={{ padding: "9px 0", borderBottom: `1px solid ${A.rule}` }}>
                <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                  <span style={{ fontFamily: AD, fontSize: 22, fontWeight: 900, color: A.brass,
                    lineHeight: 1, minWidth: 26 }}>{i+1}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: ABody, fontSize: 9, fontWeight: 700, letterSpacing: "0.18em",
                      color: A.mute, marginBottom: 3 }}>{k}</div>
                    <div style={{ fontFamily: ABody, fontSize: m ? 13 : 14, color: A.ink }}>{v}</div>
                  </div></div></div>))}
            <div style={{ marginTop: 20, display: "flex", gap: 10, flexDirection: m ? "column" : "row" }}>
              <div style={{ flex: 1, borderBottom: `1px solid ${A.ink}`, padding: "11px 2px",
                fontFamily: ABody, fontSize: 14, color: A.mute }}>you@email.com</div>
              <div style={{ fontFamily: ABody, fontSize: 10, fontWeight: 700, letterSpacing: "0.18em",
                padding: "14px 24px", background: A.brass, color: A.paper, textAlign: "center" }}>SEND THE FILE</div>
            </div>
          </div>
        </div>
      </div>

      {/* PULL QUOTE — wine field */}
      <div style={{ background: A.wine, padding: m ? "44px 18px" : "78px 40px", marginTop: m ? 40 : 76 }}>
        <div style={{ maxWidth: 900 }}>
          <div style={{ fontFamily: ABody, fontSize: 9.5, fontWeight: 700, letterSpacing: "0.24em",
            color: A.brass, marginBottom: 20 }}>THE GAP</div>
          <p style={{ fontFamily: AD, fontSize: m ? 26 : 46, fontWeight: 400, fontStyle: "italic",
            lineHeight: 1.24, color: A.paper, margin: 0, letterSpacing: "-0.02em" }}>
            The problem was never your taste. It was that no one ever gave you a way to put it on paper.
          </p>
        </div>
      </div>

      {/* LIBRARY — asymmetric editorial grid */}
      <div style={{ padding: m ? "40px 18px 50px" : "70px 40px 80px" }}>
        <div style={{ borderTop: `1px solid ${A.rule}`, paddingTop: 12, marginBottom: 26,
          display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontFamily: AMono, fontSize: 9, letterSpacing: "0.18em", color: A.mute }}>II. THE LIBRARY</span>
          <span style={{ fontFamily: AMono, fontSize: 9, letterSpacing: "0.18em", color: A.mute }}>002</span>
        </div>
        <h2 style={{ fontFamily: AD, fontSize: m ? 32 : 54, fontWeight: 900, lineHeight: 1.0,
          letterSpacing: "-0.03em", color: A.ink, margin: "0 0 30px" }}>
          Start <span style={{ fontStyle: "italic", fontWeight: 400 }}>wherever</span> you are.</h2>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr 1fr" : "1.6fr 1fr 1fr", gap: m ? 16 : 26 }}>
          {[["PROMPTED. Core","The complete method","$37","living",true],
            ["Studio Edition","Small space design","$27","studio"],
            ["First Home Guide","The missing manual","$47","doorway"]].map(([t,s,p,v,big],i) => (
            <div key={t} onMouseEnter={() => setHov(t)} onMouseLeave={() => setHov(null)}
              style={{ cursor: "pointer", gridColumn: m && i === 0 ? "1 / -1" : "auto" }}>
              <div style={{ overflow: "hidden", aspectRatio: big && !m ? "4/5" : "3/4", position: "relative" }}>
                <Room v={v} style={{ width: "100%", height: "100%",
                  transform: hov === t ? "scale(1.03)" : "scale(1)", transition: "transform 600ms cubic-bezier(0.16,1,0.3,1)" }} />
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: hov === t ? A.brass : "transparent", transition: "background 200ms" }} />
              </div>
              <div style={{ fontFamily: AD, fontSize: m ? 17 : big ? 26 : 20, fontWeight: 900,
                color: A.ink, marginTop: 12, letterSpacing: "-0.02em" }}>{t}</div>
              <div style={{ fontFamily: ABody, fontSize: 12.5, color: A.mute, marginTop: 4 }}>{s}</div>
              <div style={{ fontFamily: AMono, fontSize: 11, color: A.wine, marginTop: 8, letterSpacing: "0.1em" }}>{p}</div>
            </div>))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ background: A.ink, padding: m ? "40px 18px 28px" : "60px 40px 36px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexDirection: m ? "column" : "row", gap: m ? 24 : 0 }}>
          <div>
            <div style={{ fontFamily: AD, fontSize: m ? 28 : 40, fontWeight: 900, color: A.paper,
              letterSpacing: "-0.03em", lineHeight: 1 }}>One letter<br/>
              <span style={{ fontStyle: "italic", fontWeight: 400, color: A.brass }}>a week.</span></div>
          </div>
          <div style={{ display: "flex", gap: 10, width: m ? "100%" : 380 }}>
            <div style={{ flex: 1, borderBottom: `1px solid ${A.brass}`, padding: "11px 2px",
              fontFamily: ABody, fontSize: 14, color: "rgba(244,239,228,0.45)" }}>you@email.com</div>
            <div style={{ fontFamily: ABody, fontSize: 10, fontWeight: 700, letterSpacing: "0.16em",
              padding: "13px 20px", background: A.brass, color: A.ink }}>SEND</div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(244,239,228,0.15)", marginTop: 32, paddingTop: 16,
          fontFamily: AMono, fontSize: 9, letterSpacing: "0.18em", color: "rgba(244,239,228,0.4)" }}>
          PROMPTED. © 2026 — LOS ANGELES</div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   DIRECTION B — ARCHITECTURAL MINIMALISM
   Visible modular grid. Extreme whitespace.
   Small quiet type. Nothing overlaps. Gallery.
   ══════════════════════════════════════════ */
const B = {
  ink: "#1A1A18", paper: "#FBFAF7", forest: "#243B31", brass: "#A38B52",
  rule: "#E2DFD8", mute: "#8A8880", stone: "#EFEDE7",
};
const BD = "'Cormorant Garamond', Georgia, serif";
const BBody = "'Inter', -apple-system, 'Segoe UI', sans-serif";
const BMono = "'SF Mono', 'JetBrains Mono', monospace";

function DirB({ m }) {
  const [hov, setHov] = useState(null);
  const Grid = () => !m && (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "grid",
      gridTemplateColumns: "repeat(12,1fr)", gap: 0, padding: "0 60px", zIndex: 1 }}>
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{ borderRight: i < 11 ? `1px solid ${B.rule}` : "none", opacity: 0.5 }} />))}
    </div>
  );
  return (
    <div style={{ background: B.paper, fontFamily: BBody, minHeight: "100%", position: "relative" }}>
      <Grid />
      {/* NAV — hairline, tiny */}
      <div style={{ position: "relative", zIndex: 2, padding: m ? "20px 20px" : "30px 60px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: `1px solid ${B.rule}` }}>
        <div style={{ fontFamily: BMono, fontSize: m ? 11 : 12, fontWeight: 500,
          letterSpacing: "0.3em", color: B.ink }}>PROMPTED.</div>
        {!m && <div style={{ display: "flex", gap: 34 }}>
          {["Method", "Library", "Studio", "Stories"].map(t => (
            <span key={t} style={{ fontSize: 12.5, fontWeight: 400, color: B.mute, letterSpacing: "0.01em" }}>{t}</span>))}
        </div>}
        <div style={{ fontFamily: BMono, fontSize: 10, letterSpacing: "0.12em", color: B.mute }}>
          {m ? "≡" : "ENTER →"}</div>
      </div>

      {/* HERO — image in strict frame, type below, huge whitespace */}
      <div style={{ position: "relative", zIndex: 2, padding: m ? "36px 20px 0" : "80px 60px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(12,1fr)", gap: m ? 0 : 24 }}>
          <div style={{ gridColumn: m ? "auto" : "1 / 8" }}>
            <div style={{ aspectRatio: m ? "4/3" : "16/10", overflow: "hidden" }}>
              <Room v="doorway" style={{ width: "100%", height: "100%" }} /></div>
            <div style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.14em", color: B.mute,
              marginTop: 12, textTransform: "uppercase" }}>Fig. 01 — The threshold</div>
          </div>
          <div style={{ gridColumn: m ? "auto" : "9 / 13", paddingTop: m ? 32 : 0,
            display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.18em", color: B.brass,
              textTransform: "uppercase", marginBottom: 20 }}>AI home design</div>
            <h1 style={{ fontFamily: BD, fontSize: m ? 38 : 44, fontWeight: 300, lineHeight: 1.14,
              letterSpacing: "-0.01em", color: B.ink, margin: 0 }}>
              You already know what you want it to feel like.</h1>
          </div>
        </div>
      </div>

      {/* Statement + CTA — enormous vertical space */}
      <div style={{ position: "relative", zIndex: 2, padding: m ? "48px 20px" : "120px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(12,1fr)", gap: 24 }}>
          <div style={{ gridColumn: m ? "auto" : "3 / 10" }}>
            <p style={{ fontFamily: BBody, fontSize: m ? 15 : 17, lineHeight: 1.75, color: B.ink,
              margin: "0 0 34px", fontWeight: 300 }}>
              PROMPTED. teaches you to design any room in your home using AI — no designer,
              no renovation budget, no permission required.</p>
            <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
              <div onMouseEnter={() => setHov("cta")} onMouseLeave={() => setHov(null)}
                style={{ fontFamily: BMono, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase",
                  padding: "15px 0", color: B.ink, cursor: "pointer",
                  borderBottom: `1px solid ${hov === "cta" ? B.brass : B.ink}`, transition: "border-color 240ms" }}>
                See what's possible →</div>
              <span style={{ fontFamily: BMono, fontSize: 10.5, letterSpacing: "0.16em",
                textTransform: "uppercase", color: B.mute }}>Read the method</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 2, padding: m ? "0 20px" : "0 60px" }}>
        <div style={{ borderTop: `1px solid ${B.rule}` }} /></div>

      {/* DEMO — modular, aligned, quiet */}
      <div style={{ position: "relative", zIndex: 2, padding: m ? "48px 20px" : "100px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(12,1fr)", gap: 24 }}>
          <div style={{ gridColumn: m ? "auto" : "1 / 4" }}>
            <div style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.18em", color: B.brass,
              textTransform: "uppercase", marginBottom: 16 }}>01 / The method</div>
            <h2 style={{ fontFamily: BD, fontSize: m ? 30 : 34, fontWeight: 300, lineHeight: 1.2,
              color: B.ink, margin: "0 0 16px", letterSpacing: "-0.01em" }}>
              Describe how you want one room to feel.</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, color: B.mute, margin: 0, fontWeight: 300 }}>
              Not how it should look. How it should feel when you walk in.</p>
          </div>
          <div style={{ gridColumn: m ? "auto" : "5 / 13", marginTop: m ? 30 : 0 }}>
            <div style={{ aspectRatio: "16/9", overflow: "hidden", marginBottom: 28 }}>
              <Room v="living" style={{ width: "100%", height: "100%" }} /></div>
            <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr", gap: m ? 0 : 30 }}>
              {[["Subject","A primary living room, 14ft ceilings"],
                ["Style","warm transitional, Japandi restraint"],
                ["Materials","white oak, unlacquered brass, bouclé"],
                ["Lighting","late afternoon, low and directional"],
                ["Camera","wide architectural, slight upward angle"],
                ["Quality","hyperrealistic, 8K, editorial"]].map(([k,v]) => (
                <div key={k} style={{ padding: "13px 0", borderBottom: `1px solid ${B.rule}` }}>
                  <div style={{ fontFamily: BMono, fontSize: 9, letterSpacing: "0.16em", color: B.brass,
                    textTransform: "uppercase", marginBottom: 5 }}>{k}</div>
                  <div style={{ fontSize: 13.5, color: B.ink, fontWeight: 300, lineHeight: 1.5 }}>{v}</div>
                </div>))}
            </div>
            <div style={{ marginTop: 30, display: "flex", gap: 18, alignItems: "flex-end",
              flexDirection: m ? "column" : "row" }}>
              <div style={{ flex: 1, width: m ? "100%" : "auto" }}>
                <div style={{ fontFamily: BMono, fontSize: 9, letterSpacing: "0.16em", color: B.mute,
                  textTransform: "uppercase", marginBottom: 8 }}>Where should we send it</div>
                <div style={{ borderBottom: `1px solid ${B.ink}`, padding: "10px 0",
                  fontSize: 14, color: B.mute, fontWeight: 300 }}>you@email.com</div>
              </div>
              <div style={{ fontFamily: BMono, fontSize: 10.5, letterSpacing: "0.16em",
                textTransform: "uppercase", padding: "13px 0", color: B.ink,
                borderBottom: `1px solid ${B.brass}`, whiteSpace: "nowrap" }}>Send the file →</div>
            </div>
          </div>
        </div>
      </div>

      {/* THE GAP — forest, centered, spare */}
      <div style={{ position: "relative", zIndex: 2, background: B.forest,
        padding: m ? "64px 20px" : "140px 60px" }}>
        <div style={{ maxWidth: 660, margin: "0 auto", textAlign: m ? "left" : "center" }}>
          <div style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.2em", color: B.brass,
            textTransform: "uppercase", marginBottom: 26 }}>02 / The gap</div>
          <p style={{ fontFamily: BD, fontSize: m ? 27 : 38, fontWeight: 300, lineHeight: 1.35,
            color: B.paper, margin: 0, letterSpacing: "-0.005em" }}>
            The problem was never your taste. It was that no one ever gave you a way to put it on paper.</p>
        </div>
      </div>

      {/* LIBRARY — even grid, wide mats, quiet */}
      <div style={{ position: "relative", zIndex: 2, padding: m ? "48px 20px 56px" : "110px 60px 120px" }}>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(12,1fr)", gap: 24, marginBottom: m ? 30 : 50 }}>
          <div style={{ gridColumn: m ? "auto" : "1 / 5" }}>
            <div style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.18em", color: B.brass,
              textTransform: "uppercase", marginBottom: 16 }}>03 / The library</div>
            <h2 style={{ fontFamily: BD, fontSize: m ? 30 : 34, fontWeight: 300, lineHeight: 1.2,
              color: B.ink, margin: 0, letterSpacing: "-0.01em" }}>Start wherever you are.</h2>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr 1fr" : "repeat(3,1fr)", gap: m ? 18 : 40 }}>
          {[["PROMPTED. Core","The complete method","$37","living"],
            ["Studio Edition","Small space design","$27","studio"],
            ["First Home Guide","The missing manual","$47","doorway"]].map(([t,s,p,v]) => (
            <div key={t} onMouseEnter={() => setHov(t)} onMouseLeave={() => setHov(null)} style={{ cursor: "pointer" }}>
              <div style={{ background: B.stone, padding: m ? 12 : 22 }}>
                <div style={{ aspectRatio: "3/4", overflow: "hidden" }}>
                  <Room v={v} style={{ width: "100%", height: "100%" }} /></div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline",
                marginTop: 16, borderBottom: `1px solid ${hov === t ? B.brass : "transparent"}`,
                paddingBottom: 8, transition: "border-color 240ms" }}>
                <div>
                  <div style={{ fontFamily: BD, fontSize: m ? 18 : 21, fontWeight: 400, color: B.ink }}>{t}</div>
                  <div style={{ fontSize: 12.5, color: B.mute, marginTop: 4, fontWeight: 300 }}>{s}</div>
                </div>
                <div style={{ fontFamily: BMono, fontSize: 12, color: B.ink, letterSpacing: "0.06em" }}>{p}</div>
              </div>
            </div>))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ position: "relative", zIndex: 2, borderTop: `1px solid ${B.rule}`,
        padding: m ? "44px 20px 30px" : "80px 60px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(12,1fr)", gap: 24 }}>
          <div style={{ gridColumn: m ? "auto" : "1 / 6" }}>
            <div style={{ fontFamily: BD, fontSize: m ? 26 : 30, fontWeight: 300, color: B.ink,
              lineHeight: 1.25, marginBottom: 12 }}>One letter a week.</div>
            <p style={{ fontSize: 13.5, color: B.mute, margin: "0 0 24px", fontWeight: 300 }}>
              One room, one prompt, one idea. Nothing else.</p>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
              <div style={{ flex: 1, borderBottom: `1px solid ${B.ink}`, padding: "10px 0",
                fontSize: 14, color: B.mute, fontWeight: 300 }}>you@email.com</div>
              <div style={{ fontFamily: BMono, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase",
                color: B.ink, borderBottom: `1px solid ${B.brass}`, padding: "10px 0", whiteSpace: "nowrap" }}>Send →</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: m ? 40 : 70, paddingTop: 18, borderTop: `1px solid ${B.rule}`,
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.24em", color: B.ink }}>PROMPTED.</span>
          <span style={{ fontFamily: BMono, fontSize: 9.5, letterSpacing: "0.1em", color: B.mute }}>© 2026 — LOS ANGELES</span>
        </div>
      </div>
    </div>
  );
}

/* ══════════ SHELL ══════════ */
export default function Concepts() {
  const [dir, setDir] = useState("A");
  const [dev, setDev] = useState("desktop");
  const m = dev === "mobile";
  const w = m ? 390 : 1180;

  const swatch = (c, l) => (
    <div key={c} style={{ textAlign: "center" }}>
      <div style={{ width: 34, height: 34, background: c, border: "1px solid rgba(255,255,255,0.12)" }} />
      <div style={{ fontFamily: "monospace", fontSize: 7.5, color: "rgba(255,255,255,0.4)",
        marginTop: 5, letterSpacing: "0.06em" }}>{l}</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A09", padding: "24px 16px 48px",
      fontFamily: "-apple-system, sans-serif", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <style>{`::-webkit-scrollbar{width:0;height:0;} *{scrollbar-width:none;box-sizing:border-box;}`}</style>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontFamily: "monospace", fontSize: 10.5, letterSpacing: "0.3em",
          color: "#B08D45", fontWeight: 700 }}>PHASE 1 — VISUAL DIRECTION</div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 22, color: "rgba(255,255,255,0.85)",
          margin: "10px 0 4px" }}>PROMPTED. Homepage</div>
        <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>
          Two directions · same content, same conversion mechanics</div>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ display: "inline-flex", border: "1px solid rgba(255,255,255,0.16)" }}>
          {[["A", "Direction A — Editorial"], ["B", "Direction B — Architectural"]].map(([id, l], i) => (
            <button key={id} onClick={() => setDir(id)} style={{ fontFamily: "monospace", fontSize: 10.5,
              letterSpacing: "0.1em", textTransform: "uppercase", padding: "11px 20px",
              background: dir === id ? "#B08D45" : "transparent", color: dir === id ? "#0A0A09" : "rgba(255,255,255,0.6)",
              border: "none", borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.16)" : "none",
              cursor: "pointer", fontWeight: dir === id ? 700 : 500, borderRadius: 0 }}>{l}</button>))}
        </div>
        <div style={{ display: "inline-flex", border: "1px solid rgba(255,255,255,0.16)" }}>
          {[["desktop", "Desktop"], ["mobile", "Mobile"]].map(([id, l], i) => (
            <button key={id} onClick={() => setDev(id)} style={{ fontFamily: "monospace", fontSize: 10.5,
              letterSpacing: "0.1em", textTransform: "uppercase", padding: "11px 18px",
              background: dev === id ? "rgba(255,255,255,0.9)" : "transparent",
              color: dev === id ? "#0A0A09" : "rgba(255,255,255,0.6)", border: "none",
              borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.16)" : "none",
              cursor: "pointer", fontWeight: dev === id ? 700 : 500, borderRadius: 0 }}>{l}</button>))}
        </div>
      </div>

      <div style={{ width: "100%", maxWidth: w, transition: "max-width 400ms cubic-bezier(0.16,1,0.3,1)" }}>
        <div style={{ border: m ? "9px solid #17130F" : "1px solid rgba(255,255,255,0.14)",
          borderRadius: m ? 36 : 0, overflow: "hidden", height: m ? 780 : 720, maxHeight: "72vh",
          boxShadow: "0 36px 80px rgba(0,0,0,0.65)", position: "relative",
          background: dir === "A" ? A.paper : B.paper }}>
          {!m && (
            <div style={{ height: 30, background: "#17130F", display: "flex", alignItems: "center",
              padding: "0 12px", gap: 6, position: "relative", zIndex: 20 }}>
              {["#8B3A2E", "#B08D45", "#3B5E45"].map(c => (
                <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />))}
              <div style={{ flex: 1, textAlign: "center", fontFamily: "monospace", fontSize: 9.5,
                color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em" }}>prompted.com</div>
            </div>)}
          {m && <div style={{ position: "absolute", top: 7, left: "50%", transform: "translateX(-50%)",
            width: 98, height: 22, background: "#17130F", borderRadius: 12, zIndex: 100 }} />}
          <div style={{ height: m ? "100%" : "calc(100% - 30px)", overflowY: "auto" }}>
            {dir === "A" ? <DirA m={m} /> : <DirB m={m} />}
          </div>
        </div>
      </div>

      {/* Spec strip */}
      <div style={{ maxWidth: w, width: "100%", marginTop: 26, paddingTop: 22,
        borderTop: "1px solid rgba(255,255,255,0.1)", display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 28 }}>
        <div>
          <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.18em",
            color: "#B08D45", marginBottom: 12 }}>PALETTE</div>
          <div style={{ display: "flex", gap: 7 }}>
            {dir === "A"
              ? [[A.ink,"INK"],[A.paper,"PAPER"],[A.wine,"WINE"],[A.brass,"BRASS"],[A.rule,"RULE"]].map(([c,l]) => swatch(c,l))
              : [[B.ink,"INK"],[B.paper,"PAPER"],[B.forest,"FOREST"],[B.brass,"BRASS"],[B.stone,"STONE"]].map(([c,l]) => swatch(c,l))}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.18em",
            color: "#B08D45", marginBottom: 12 }}>TYPOGRAPHY</div>
          {dir === "A" ? (<>
            <div style={{ fontFamily: AD, fontSize: 24, fontWeight: 900, color: "rgba(255,255,255,0.9)",
              letterSpacing: "-0.03em", lineHeight: 1.1 }}>Playfair 900</div>
            <div style={{ fontFamily: AD, fontSize: 17, fontStyle: "italic", color: "#B08D45", marginTop: 2 }}>italic 400</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 8 }}>Helvetica Neue · 700 caps 0.2em</div>
          </>) : (<>
            <div style={{ fontFamily: BD, fontSize: 26, fontWeight: 300, color: "rgba(255,255,255,0.9)",
              lineHeight: 1.1 }}>Cormorant 300</div>
            <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.5)", marginTop: 8, fontWeight: 300 }}>Inter 300 · body 17/1.75</div>
            <div style={{ fontFamily: "monospace", fontSize: 9.5, color: "#B08D45", marginTop: 6,
              letterSpacing: "0.16em" }}>MONO 0.18EM LABELS</div>
          </>)}
        </div>
        <div>
          <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.18em",
            color: "#B08D45", marginBottom: 12 }}>SIGNATURE MOVE</div>
          <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
            {dir === "A"
              ? "Type block overlapping the hero image, seated on a 3px brass rule. Numbered variables as oversized display numerals."
              : "A visible 12-column hairline grid running the full page. Nothing overlaps. Images sit in wide stone mats."}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.18em",
            color: "#B08D45", marginBottom: 12 }}>MOTION</div>
          <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
            {dir === "A"
              ? "Image scale 1.03 on hover, 600ms. Brass rule appears on card top edge. Type reveals with 80ms stagger."
              : "No transforms. Hairline underline appears beneath cards on hover, 240ms. Opacity-only section reveals."}
          </div>
        </div>
      </div>
    </div>
  );
}
