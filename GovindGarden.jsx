import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════ STYLES ═══════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#060a06;--surf:#0d1410;--card:#121a13;--bdr:#1a2a1b;
  --g1:#163320;--g2:#2d6a4f;--g3:#40916c;--g4:#52b788;--g5:#74c69d;
  --gold:#c9940f;--goldl:#e9c46a;--goldd:#7a5b0a;
  --tx:#dde9df;--txm:#6a9070;--txd:#3d5e41;
  --red:#b83232;--redf:#e07060;--blu:#3a8fd1;--bluf:#74b9e9;
  --r:12px;--rl:18px;
}
.root{font-family:'Outfit',sans-serif;background:var(--bg);color:var(--tx);min-height:100vh;overflow-x:hidden}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--surf)}::-webkit-scrollbar-thumb{background:var(--g2);border-radius:2px}
.nav{background:linear-gradient(180deg,#0c1a0d 0%,#080e08 100%);border-bottom:1px solid var(--bdr);padding:0 20px;height:58px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100;gap:12px}
.logo{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:700;color:var(--gold);letter-spacing:.06em;display:flex;align-items:center;gap:8px;white-space:nowrap}
.logo-sub{color:var(--g5);font-size:11px;font-family:'Outfit',sans-serif;font-weight:400;letter-spacing:.14em;opacity:.8}
.tabs{display:flex;gap:3px;flex-wrap:nowrap;overflow-x:auto}
.tab{padding:6px 13px;border-radius:8px;border:1px solid transparent;background:transparent;color:var(--txm);font-family:'Outfit',sans-serif;font-size:12.5px;font-weight:500;cursor:pointer;transition:all .18s;letter-spacing:.03em;white-space:nowrap;display:flex;align-items:center;gap:5px}
.tab:hover{color:var(--tx);background:var(--card)}
.tab.on{background:var(--g1);border-color:var(--g2);color:var(--g5)}
.pg{padding:22px;max-width:1380px;margin:0 auto}
.card{background:var(--card);border:1px solid var(--bdr);border-radius:var(--rl);padding:18px}
.btn{display:inline-flex;align-items:center;gap:5px;padding:9px 18px;border-radius:9px;border:none;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .18s;letter-spacing:.02em;white-space:nowrap}
.btn-p{background:linear-gradient(135deg,#2d6a4f,#1a4535);color:#fff}
.btn-p:hover{background:linear-gradient(135deg,#40916c,#2d6a4f);transform:translateY(-1px);box-shadow:0 4px 14px rgba(45,106,79,.45)}
.btn-g{background:linear-gradient(135deg,#c9940f,#8a6208);color:#030703}
.btn-g:hover{background:linear-gradient(135deg,#e9c46a,#c9940f);transform:translateY(-1px)}
.btn-o{background:transparent;border:1px solid var(--bdr);color:var(--txm)}
.btn-o:hover{border-color:var(--g2);color:var(--g5)}
.btn-d{background:rgba(184,50,50,.14);border:1px solid rgba(184,50,50,.3);color:var(--redf)}
.btn-d:hover{background:rgba(184,50,50,.28)}
.btn-b{background:rgba(58,143,209,.14);border:1px solid rgba(58,143,209,.3);color:var(--bluf)}
.btn-b:hover{background:rgba(58,143,209,.28)}
.btn-sm{padding:4px 10px;font-size:12px;border-radius:7px}
.btn-lg{padding:14px 30px;font-size:15px;border-radius:13px}
.inp{width:100%;background:var(--surf);border:1px solid var(--bdr);border-radius:9px;padding:11px 13px;color:var(--tx);font-family:'Outfit',sans-serif;font-size:13px;outline:none;transition:border-color .18s}
.inp:focus{border-color:var(--g2)}
.inp option{background:var(--surf)}
.lbl{font-size:10.5px;font-weight:700;color:var(--txm);text-transform:uppercase;letter-spacing:.09em;margin-bottom:5px;display:block}
.badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:20px;font-size:10px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.bw{background:rgba(45,106,79,.18);color:var(--g5);border:1px solid rgba(45,106,79,.3)}
.bc{background:rgba(201,148,15,.18);color:var(--goldl);border:1px solid rgba(201,148,15,.3)}
.ba{background:rgba(58,143,209,.18);color:var(--bluf);border:1px solid rgba(58,143,209,.3)}
.bs{background:rgba(39,174,96,.18);color:#55d98d;border:1px solid rgba(39,174,96,.3)}
.bsk{background:rgba(184,50,50,.18);color:var(--redf);border:1px solid rgba(184,50,50,.3)}
.tbl{width:100%;border-collapse:collapse;font-size:12.5px}
.tbl th{padding:9px 11px;text-align:left;font-size:10px;font-weight:700;color:var(--txd);text-transform:uppercase;letter-spacing:.09em;border-bottom:1px solid var(--bdr);background:var(--surf);white-space:nowrap}
.tbl td{padding:9px 11px;border-bottom:1px solid rgba(26,42,27,.6);vertical-align:middle}
.tbl tr:hover td{background:rgba(45,106,79,.04)}
.tbl tr.vip-row td{background:rgba(201,148,15,.035)}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
@media(max-width:920px){.g4{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.g4,.g3,.g2{grid-template-columns:1fr}.pg{padding:14px}.nav{padding:0 12px}.tab .tlabel{display:none}}
.flex{display:flex}.frow{display:flex;flex-wrap:wrap}.fcol{display:flex;flex-direction:column}.ic{align-items:center}.jb{justify-content:space-between}.jc{justify-content:center}
.gap1{gap:4px}.gap2{gap:8px}.gap3{gap:12px}.gap4{gap:16px}.gap6{gap:24px}
.mt1{margin-top:4px}.mt2{margin-top:8px}.mt3{margin-top:12px}.mt4{margin-top:16px}.mt6{margin-top:24px}
.mb1{margin-bottom:4px}.mb2{margin-bottom:8px}.mb3{margin-bottom:12px}.mb4{margin-bottom:18px}
.w100{width:100%}.tc{text-align:center}
.tgold{color:var(--gold)}.tgreen{color:var(--g5)}.tmut{color:var(--txm)}.tdim{color:var(--txd)}
.tsm{font-size:12.5px}.txs{font-size:11px}.tlg{font-size:18px}
.fw7{font-weight:700}.fw6{font-weight:600}.fw5{font-weight:500}
.serif{font-family:'Cormorant Garamond',serif}
.divider{height:1px;background:var(--bdr);margin:14px 0}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;z-index:200;backdrop-filter:blur(8px);animation:fadeIn .25s}
.popup{background:linear-gradient(145deg,#131e14,#0c1310);border:1px solid var(--gold);border-radius:22px;padding:36px 32px;width:min(420px,92vw);text-align:center;box-shadow:0 0 40px rgba(201,148,15,.18),0 20px 60px rgba(0,0,0,.85);animation:slideUp .28s}
.ticket{background:linear-gradient(145deg,#131e14,#0a1209);border:1px solid var(--gold);border-radius:18px;padding:28px;max-width:380px;margin:0 auto;position:relative;overflow:hidden;box-shadow:0 0 24px rgba(201,148,15,.12)}
.scard{background:var(--card);border:1px solid var(--bdr);border-radius:var(--rl);overflow:hidden;cursor:pointer;transition:all .22s;position:relative}
.scard:hover{transform:translateY(-3px);border-color:var(--g3);box-shadow:0 8px 28px rgba(0,0,0,.55)}
.scard.sel{border-color:var(--gold);box-shadow:0 0 18px rgba(201,148,15,.18)}
.simg{height:105px;display:flex;align-items:center;justify-content:center;font-size:42px;position:relative}
.simg::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,var(--card))}
.cbar{height:5px;background:var(--bdr);border-radius:3px;overflow:hidden;margin-top:5px}
.cfill{height:100%;border-radius:3px;transition:width .5s}
.msec{position:absolute;border-radius:9px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all .18s;border:1px solid rgba(255,255,255,.07);font-size:9px;font-weight:700;letter-spacing:.06em;color:rgba(255,255,255,.92);text-shadow:0 1px 4px rgba(0,0,0,.95);overflow:hidden;user-select:none}
.msec:hover{z-index:10;transform:scale(1.05);border-color:var(--gold)}
.msec.msel{z-index:10;border:2px solid var(--gold)!important;box-shadow:0 0 18px rgba(201,148,15,.55)}
.scard-body{padding:11px 13px}
.stat-card{background:var(--card);border:1px solid var(--bdr);border-radius:var(--rl);padding:18px 20px;position:relative;overflow:hidden}
.stat-card::after{content:'';position:absolute;bottom:-10px;right:-10px;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,rgba(45,106,79,.09),transparent 70%)}
.btoken{background:var(--card);border:1px solid var(--bdr);border-radius:11px;padding:13px 16px;text-align:center;transition:all .2s}
.btoken.act{border-color:var(--gold);background:rgba(201,148,15,.07)}
.hero{min-height:calc(100vh - 58px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;background:radial-gradient(ellipse 80% 50% at 50% 0%,rgba(45,106,79,.14) 0%,transparent 65%)}
.board-scr{min-height:calc(100vh - 58px);display:flex;flex-direction:column;padding:28px;background:radial-gradient(ellipse 100% 40% at 50% 0%,rgba(45,106,79,.08) 0%,transparent 60%)}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{transform:translateY(18px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes glow{0%,100%{box-shadow:0 0 8px rgba(201,148,15,.3)}50%{box-shadow:0 0 22px rgba(201,148,15,.7)}}
.pulseAnim{animation:pulse 1.6s ease-in-out infinite}
.glowAnim{animation:glow 2s ease-in-out infinite}
`;

function injectStyles() {
  if (document.getElementById("gg-css")) return;
  const s = document.createElement("style");
  s.id = "gg-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}

/* ═══════════════════════════════ DATA ═══════════════════════════════ */
const SECTIONS = [
  { id:"MORAR",  name:"MORAR",  desc:"Semi Outdoor",        emoji:"🌿", vibe:"Breezy semi-open surrounded by lush greenery",         cap:8,  tables:4,  grad:"linear-gradient(135deg,rgba(45,106,79,.55),rgba(18,48,26,.75))" },
  { id:"AURI",   name:"AURI",   desc:"Premium Seating",     emoji:"✨", vibe:"Exclusive curated lighting & total privacy",            cap:6,  tables:3,  grad:"linear-gradient(135deg,rgba(190,140,15,.55),rgba(85,60,5,.75))"  },
  { id:"LIVA",   name:"LIVA",   desc:"Rooftop",             emoji:"🌙", vibe:"Panoramic city views & magical starlit dining",         cap:10, tables:5,  grad:"linear-gradient(135deg,rgba(30,58,130,.55),rgba(8,18,58,.75))"  },
  { id:"ZURI",   name:"ZURI",   desc:"Indoor AC",           emoji:"❄️", vibe:"Climate-controlled serenity with ambient lighting",     cap:12, tables:6,  grad:"linear-gradient(135deg,rgba(26,68,108,.55),rgba(8,28,50,.75))"  },
  { id:"GORAVI", name:"GORAVI", desc:"Candlelight Outdoor",  emoji:"🕯️", vibe:"Intimate candlelit tables for two under the stars",    cap:5,  tables:3,  grad:"linear-gradient(135deg,rgba(130,38,38,.55),rgba(58,8,8,.75))"   },
  { id:"REVA",   name:"REVA",   desc:"Open Area",           emoji:"☀️", vibe:"Spacious open-air dining with natural breeze",          cap:15, tables:8,  grad:"linear-gradient(135deg,rgba(60,90,25,.55),rgba(18,38,8,.75))"   },
  { id:"MIVA",   name:"MIVA",   desc:"Indoor Fine Dine",    emoji:"🍽️", vibe:"White-cloth elegance & refined fine dining",            cap:8,  tables:4,  grad:"linear-gradient(135deg,rgba(68,38,108,.55),rgba(28,8,58,.75))"  },
  { id:"HALL",   name:"HALL",   desc:"Banquet Hall",        emoji:"🎉", vibe:"Grand venue for events, celebrations & gatherings",     cap:50, tables:20, grad:"linear-gradient(135deg,rgba(100,58,8,.55),rgba(48,18,4,.75))"   },
];

const MAP_POS = {
  MORAR:  { x:3,  y:28, w:19, h:23 },
  AURI:   { x:26, y:3,  w:16, h:22 },
  LIVA:   { x:46, y:3,  w:20, h:22 },
  ZURI:   { x:70, y:3,  w:27, h:22 },
  GORAVI: { x:3,  y:55, w:19, h:22 },
  REVA:   { x:26, y:29, w:24, h:24 },
  MIVA:   { x:54, y:29, w:19, h:24 },
  HALL:   { x:26, y:57, w:71, h:30 },
};

const OCCASIONS = ["None","Birthday","Anniversary","Date Night","Business","Family Gathering","Engagement","Other"];

const CROWD_INIT = { MORAR:62, AURI:88, LIVA:38, ZURI:74, GORAVI:92, REVA:28, MIVA:55, HALL:18 };

let _tok = 1000;
const genToken  = () => `GG-${++_tok}`;
const timeNow   = () => new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"});
const calcWait  = (pos) => Math.max(5, pos * 7);
const crowdStat = (p) => p < 50 ? { label:"Available", cls:"bw" } : p < 82 ? { label:"Busy", cls:"bc" } : { label:"Full", cls:"bsk" };
const crowdClr  = (p) => p < 50 ? "var(--g3)" : p < 82 ? "var(--gold)" : "var(--red)";

const INIT_QUEUE = [
  { token:"GG-0991", name:"Sharma Family", phone:"98765xxxxx", guests:4, section:"ZURI",   occasion:"Birthday",         notes:"",                  joinTime:"07:30 PM", status:"Waiting", vip:false },
  { token:"GG-0992", name:"Priya R.",      phone:"99887xxxxx", guests:2, section:"GORAVI", occasion:"Anniversary",      notes:"Window seat pref",  joinTime:"07:35 PM", status:"Called",  vip:true  },
  { token:"GG-0993", name:"Mehta Group",   phone:"91234xxxxx", guests:6, section:"HALL",   occasion:"Business",         notes:"",                  joinTime:"07:40 PM", status:"Waiting", vip:false },
  { token:"GG-0994", name:"Rahul K.",      phone:"87654xxxxx", guests:1, section:"AURI",   occasion:"None",             notes:"",                  joinTime:"07:42 PM", status:"Arrived", vip:false },
  { token:"GG-0995", name:"Desai Family",  phone:"76543xxxxx", guests:5, section:"REVA",   occasion:"Family Gathering", notes:"High chair needed", joinTime:"07:45 PM", status:"Waiting", vip:false },
  { token:"GG-0996", name:"Anjali M.",     phone:"70123xxxxx", guests:2, section:"LIVA",   occasion:"Date Night",       notes:"",                  joinTime:"07:48 PM", status:"Seated",  vip:true  },
];

/* ═══════════════════════════════ SUB-COMPONENTS ═══════════════════════════════ */
function StatusBadge({ s }) {
  const m = { Waiting:"bw", Called:"bc", Arrived:"ba", Seated:"bs", Skipped:"bsk" };
  return <span className={`badge ${m[s]||"bw"}`}>{s}</span>;
}

function CountdownRing({ secs, total = 180 }) {
  const r = 42, circ = 2 * Math.PI * r;
  const fill = Math.max(0, secs / total) * circ;
  const clr = secs > 90 ? "#52b788" : secs > 40 ? "var(--gold)" : "var(--red)";
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, "0");
  return (
    <div style={{ width:96, height:96, margin:"0 auto 14px", position:"relative" }}>
      <svg width="96" height="96" style={{ transform:"rotate(-90deg)" }}>
        <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="5" />
        <circle cx="48" cy="48" r={r} fill="none" stroke={clr} strokeWidth="5"
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          style={{ transition:"stroke-dasharray 1s linear, stroke .4s" }} />
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"'Cormorant Garamond',serif", fontSize:26, fontWeight:700, color:clr }}>
        {mm}:{ss}
      </div>
    </div>
  );
}

/* ═══════════════════════════════ CALL POPUP ═══════════════════════════════ */
function CallPopup({ ca, secs, onResp }) {
  return (
    <div className="overlay">
      <div className="popup glowAnim">
        <div style={{ fontSize:46, marginBottom:10, animation:"pulse 1.2s infinite" }}>🔔</div>
        <div className="serif" style={{ fontSize:26, fontWeight:700, color:"var(--gold)", marginBottom:4 }}>Your Table is Ready!</div>
        <div className="tmut tsm" style={{ marginBottom:4 }}>
          Token: <strong style={{ color:"var(--g5)" }}>{ca.token}</strong>
        </div>
        <div className="tsm" style={{ marginBottom:18 }}>
          Section <strong className="tgreen">{ca.section}</strong> is waiting for you
        </div>
        <CountdownRing secs={secs} total={ca.total || 180} />
        <div className="txs tmut" style={{ marginBottom:20 }}>Auto-skip if no response</div>
        <div className="flex frow jc gap3">
          <button className="btn btn-p" onClick={() => onResp("coming")}>✅ I'm Coming</button>
          <button className="btn btn-b" onClick={() => onResp("need2")}>⏱ Need 2 Min</button>
          <button className="btn btn-d" onClick={() => onResp("skip")}>✗ Cancel</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ LANDING ═══════════════════════════════ */
function LandingScreen({ setCustView, queue }) {
  const w = queue.filter(e => e.status === "Waiting").length;
  return (
    <div className="hero">
      <div style={{ fontSize:52, marginBottom:14 }}>🌿</div>
      <div className="serif" style={{ fontSize:"clamp(38px,8vw,68px)", fontWeight:700, color:"var(--gold)", lineHeight:1.05, letterSpacing:".04em" }}>
        Govind Garden
      </div>
      <div style={{ fontSize:"clamp(12px,2.5vw,16px)", color:"var(--txm)", marginTop:8, letterSpacing:".16em", textTransform:"uppercase", fontWeight:300 }}>
        Fine Dining · PCMC, Pune
      </div>
      <div style={{ display:"flex", gap:24, flexWrap:"wrap", justifyContent:"center", marginTop:16 }}>
        {[
          [`${w} Waiting Now`, "var(--g5)"],
          ["8 Premium Sections", "var(--goldl)"],
          ["Est. 15 min avg wait", "var(--txm)"],
        ].map(([l, c]) => (
          <span key={l} style={{ color:c, fontSize:12.5, fontWeight:600, letterSpacing:".05em" }}>{l}</span>
        ))}
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:14, justifyContent:"center", marginTop:38 }}>
        <button className="btn btn-g btn-lg" onClick={() => setCustView("JOIN")}>🍽️ Join Waitlist</button>
        <button className="btn btn-p btn-lg" onClick={() => setCustView("SECTIONS")}>🗺 View Sections</button>
        <button className="btn btn-o btn-lg" onClick={() => setCustView("MAP")}>🦅 Eagle Eye Map</button>
      </div>
      <div style={{ marginTop:44, fontSize:11, color:"var(--txd)", letterSpacing:".1em" }}>
        SCAN QR AT ENTRANCE · NO PAPER · NO WAITING IN LINE
      </div>
    </div>
  );
}

/* ═══════════════════════════════ SECTIONS GRID ═══════════════════════════════ */
function SectionsScreen({ sections, crowd, setCustView, selectedSec, setSelectedSec }) {
  return (
    <div className="pg">
      <div className="flex ic jb mb4">
        <div>
          <h2 className="serif" style={{ fontSize:28, color:"var(--gold)", fontWeight:700 }}>Our Sections</h2>
          <p className="txs tmut mt1">Select a section to join its waitlist</p>
        </div>
        <div className="flex gap2">
          <button className="btn btn-o btn-sm" onClick={() => setCustView("MAP")}>🦅 Map View</button>
          <button className="btn btn-p btn-sm" onClick={() => setCustView("JOIN")}>+ Join Waitlist</button>
        </div>
      </div>
      <div className="g4">
        {sections.map(sec => {
          const pct = crowd[sec.id] || 0;
          const { label, cls } = crowdStat(pct);
          const sel = selectedSec === sec.id;
          return (
            <div key={sec.id} className={`scard ${sel ? "sel" : ""}`}
              onClick={() => { setSelectedSec(sec.id); setCustView("JOIN"); }}>
              <div className="simg" style={{ background:sec.grad }}>
                <span style={{ position:"relative", zIndex:1, filter:"drop-shadow(0 2px 4px rgba(0,0,0,.8))" }}>{sec.emoji}</span>
              </div>
              <div className="scard-body">
                <div className="flex ic jb mb1">
                  <span className="fw7" style={{ letterSpacing:".07em", fontSize:13.5 }}>{sec.name}</span>
                  <span className={`badge ${cls}`}>{label}</span>
                </div>
                <div className="txs tmut" style={{ marginBottom:7 }}>{sec.desc} · {sec.tables} tables · {sec.cap} cap</div>
                <div className="txs tdim" style={{ fontStyle:"italic", marginBottom:8, lineHeight:1.4 }}>{sec.vibe}</div>
                <div className="cbar"><div className="cfill" style={{ width:`${pct}%`, background:crowdClr(pct) }} /></div>
                <div className="txs tmut mt1" style={{ textAlign:"right" }}>{pct}% occupied</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign:"center", marginTop:22 }}>
        <button className="btn btn-o" onClick={() => setCustView("LANDING")}>← Back</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ EAGLE EYE MAP ═══════════════════════════════ */
function EagleEyeMap({ sections, crowd, selectedSec, setSelectedSec, setCustView }) {
  const sel = sections.find(s => s.id === selectedSec);
  return (
    <div className="pg">
      <div className="flex ic jb mb4">
        <div>
          <h2 className="serif" style={{ fontSize:28, color:"var(--gold)", fontWeight:700 }}>Eagle Eye View</h2>
          <p className="txs tmut mt1">Top-down layout · click any section</p>
        </div>
        <div className="flex gap2">
          <button className="btn btn-o btn-sm" onClick={() => setCustView("SECTIONS")}>⊞ Grid</button>
          <button className="btn btn-p btn-sm" onClick={() => setCustView("JOIN")}>+ Join</button>
        </div>
      </div>
      <div className="g2" style={{ gap:20, alignItems:"start" }}>
        <div>
          <div style={{ position:"relative", paddingBottom:"78%", background:"var(--surf)", border:"1px solid var(--bdr)", borderRadius:16, overflow:"hidden" }}>
            <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", opacity:.12 }}>
              {[20,40,60,80].map(v=><line key={`h${v}`} x1="0" y1={`${v}%`} x2="100%" y2={`${v}%`} stroke="#52b788" strokeWidth=".5"/>)}
              {[20,40,60,80].map(v=><line key={`v${v}`} x1={`${v}%`} y1="0" x2={`${v}%`} y2="100%" stroke="#52b788" strokeWidth=".5"/>)}
            </svg>
            <div style={{ position:"absolute", top:9, left:12, fontSize:10, color:"var(--txd)", letterSpacing:".12em", zIndex:1, textTransform:"uppercase" }}>
              Govind Garden · PCMC
            </div>
            <div style={{ position:"absolute", bottom:7, left:"50%", transform:"translateX(-50%)", fontSize:10, color:"var(--goldl)", letterSpacing:".08em", zIndex:1, fontWeight:600 }}>
              🚪 ENTRANCE
            </div>
            {sections.map(sec => {
              const pos = MAP_POS[sec.id];
              const pct = crowd[sec.id] || 0;
              const isSel = selectedSec === sec.id;
              return (
                <div key={sec.id} className={`msec ${isSel ? "msel" : ""}`}
                  style={{ left:`${pos.x}%`, top:`${pos.y}%`, width:`${pos.w}%`, height:`${pos.h}%`, background:sec.grad }}
                  onClick={() => setSelectedSec(isSel ? null : sec.id)}>
                  <span style={{ fontSize:16, marginBottom:2 }}>{sec.emoji}</span>
                  <span>{sec.name}</span>
                  <div style={{ marginTop:4, width:"68%", height:3, background:"rgba(255,255,255,.18)", borderRadius:2, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${pct}%`, background:crowdClr(pct), borderRadius:2 }}/>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display:"flex", gap:14, marginTop:10, flexWrap:"wrap" }}>
            {[["var(--g3)","Available (<50%)"],["var(--gold)","Busy (50-82%)"],["var(--red)","Full (>82%)"]].map(([c,l])=>(
              <div key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"var(--txm)" }}>
                <div style={{ width:9, height:9, borderRadius:2, background:c }}/>{l}
              </div>
            ))}
          </div>
        </div>
        <div>
          {sel ? (
            <div className="card" style={{ animation:"slideUp .22s" }}>
              <div style={{ background:sel.grad, height:130, borderRadius:11, display:"flex", alignItems:"center", justifyContent:"center", fontSize:52, marginBottom:14 }}>
                {sel.emoji}
              </div>
              <div className="flex ic jb mb2">
                <div className="serif" style={{ fontSize:22, fontWeight:700, color:"var(--gold)" }}>{sel.name}</div>
                <span className={`badge ${crowdStat(crowd[sel.id]).cls}`}>{crowdStat(crowd[sel.id]).label}</span>
              </div>
              <div className="txs tgreen fw6 mb2">{sel.desc}</div>
              <div className="tsm tmut" style={{ fontStyle:"italic", marginBottom:12, lineHeight:1.5 }}>{sel.vibe}</div>
              <div className="divider"/>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:14 }}>
                {[["🪑 Tables",sel.tables],["👥 Cap.",sel.cap],["📊 Crowd",`${crowd[sel.id]}%`]].map(([k,v])=>(
                  <div key={k} style={{ padding:"9px 10px", background:"var(--surf)", borderRadius:8, textAlign:"center" }}>
                    <div className="txs tmut">{k}</div>
                    <div className="fw7 mt1" style={{ fontSize:15 }}>{v}</div>
                  </div>
                ))}
              </div>
              <button className="btn btn-p w100" onClick={() => setCustView("JOIN")}>
                Join {sel.name} Waitlist →
              </button>
            </div>
          ) : (
            <div className="card tc" style={{ padding:"46px 22px" }}>
              <div style={{ fontSize:34, marginBottom:10 }}>🗺</div>
              <div className="serif" style={{ fontSize:20, color:"var(--gold)" }}>Click a Section</div>
              <p className="txs tmut mt2">Select any zone on the map to view occupancy and details</p>
            </div>
          )}
          <button className="btn btn-o w100 mt3" onClick={() => setCustView("LANDING")}>← Back to Home</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ JOIN FORM ═══════════════════════════════ */
function JoinForm({ sections, crowd, selectedSec, onJoin, setCustView }) {
  const [f, setF] = useState({
    name:"", phone:"", guests:"2",
    section: selectedSec || "FASTEST",
    occasion:"None", notes:""
  });
  const upd = (k,v) => setF(p => ({ ...p, [k]:v }));
  return (
    <div className="pg" style={{ maxWidth:560, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:24 }}>
        <h2 className="serif" style={{ fontSize:30, fontWeight:700, color:"var(--gold)" }}>Join Waitlist</h2>
        <p className="txs tmut mt1">We'll notify you the moment your table is ready</p>
      </div>
      <div className="card">
        <div className="g2 gap3 mb3">
          <div>
            <label className="lbl">Your Name *</label>
            <input className="inp" placeholder="Full name" value={f.name} onChange={e => upd("name",e.target.value)}/>
          </div>
          <div>
            <label className="lbl">Phone *</label>
            <input className="inp" placeholder="10-digit number" value={f.phone} onChange={e => upd("phone",e.target.value)}/>
          </div>
        </div>
        <div className="g2 gap3 mb3">
          <div>
            <label className="lbl">Guests *</label>
            <select className="inp" value={f.guests} onChange={e => upd("guests",e.target.value)}>
              {[1,2,3,4,5,6,7,8,10,12,15,20].map(n=><option key={n} value={n}>{n} {n===1?"person":"people"}</option>)}
            </select>
          </div>
          <div>
            <label className="lbl">Preferred Section</label>
            <select className="inp" value={f.section} onChange={e => upd("section",e.target.value)}>
              <option value="FASTEST">⚡ Fastest Available</option>
              {sections.map(s=>{
                const st = crowdStat(crowd[s.id]||0);
                return <option key={s.id} value={s.id}>{s.emoji} {s.name} — {st.label}</option>;
              })}
            </select>
          </div>
        </div>
        <div className="mb3">
          <label className="lbl">Occasion</label>
          <select className="inp" value={f.occasion} onChange={e => upd("occasion",e.target.value)}>
            {OCCASIONS.map(o=><option key={o} value={o}>{o==="None"?"No special occasion":`🎊 ${o}`}</option>)}
          </select>
        </div>
        <div className="mb4">
          <label className="lbl">Special Requests</label>
          <textarea className="inp" rows={3} placeholder="Dietary needs, accessibility, seating preference..."
            value={f.notes} onChange={e => upd("notes",e.target.value)}
            style={{ resize:"vertical", minHeight:78 }}/>
        </div>
        <div className="flex gap3 frow">
          <button className="btn btn-p btn-lg" style={{ flex:1 }}
            onClick={() => {
              if (!f.name.trim() || !f.phone.trim()) { alert("Please enter name and phone number."); return; }
              onJoin(f);
            }}>
            🍽️ Confirm & Join Queue
          </button>
          <button className="btn btn-o" onClick={() => setCustView("LANDING")}>←</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ TICKET ═══════════════════════════════ */
function TicketScreen({ ticket, setCustView }) {
  const sec = SECTIONS.find(s => s.id === ticket.section);
  return (
    <div className="pg" style={{ maxWidth:420, margin:"20px auto" }}>
      <div className="ticket">
        <div style={{ position:"absolute", top:-28, right:-28, width:90, height:90, borderRadius:"50%", background:"radial-gradient(circle,rgba(201,148,15,.14),transparent 70%)" }}/>
        <div style={{ textAlign:"center", marginBottom:20 }}>
          <div style={{ fontSize:10, color:"var(--txd)", letterSpacing:".16em", textTransform:"uppercase", marginBottom:3 }}>Govind Garden · PCMC</div>
          <div className="serif" style={{ fontSize:52, fontWeight:700, color:"var(--gold)", lineHeight:1, letterSpacing:".04em" }}>{ticket.token}</div>
          <div style={{ fontSize:11, color:"var(--txm)", marginTop:3 }}>Your Queue Token — Keep this screen open</div>
        </div>
        <div style={{ height:"1px", background:"repeating-linear-gradient(90deg,var(--bdr) 0,var(--bdr) 5px,transparent 5px,transparent 10px)", margin:"14px 0" }}/>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:14 }}>
          {[
            ["Section", `${sec?.emoji} ${ticket.section}`],
            ["Queue #", `#${ticket.queuePos}`],
            ["Guests",  `${ticket.guests} ${ticket.guests>1?"guests":"guest"}`],
            ["Est. Wait", `~${ticket.waitMins} min`],
          ].map(([k,v]) => (
            <div key={k} style={{ padding:"9px 11px", background:"rgba(255,255,255,.03)", borderRadius:8, border:"1px solid var(--bdr)" }}>
              <div style={{ fontSize:10, color:"var(--txd)", textTransform:"uppercase", letterSpacing:".08em" }}>{k}</div>
              <div style={{ fontSize:13.5, fontWeight:700, color:"var(--tx)", marginTop:3 }}>{v}</div>
            </div>
          ))}
        </div>
        {ticket.occasion !== "None" && (
          <div style={{ background:"rgba(201,148,15,.08)", border:"1px solid rgba(201,148,15,.2)", borderRadius:8, padding:"7px 11px", fontSize:12, color:"var(--goldl)", marginBottom:10 }}>
            🎊 {ticket.occasion} — We'll make it memorable!
          </div>
        )}
        {ticket.notes && (
          <div style={{ background:"var(--surf)", border:"1px solid var(--bdr)", borderRadius:8, padding:"7px 11px", fontSize:11, color:"var(--txm)", marginBottom:10 }}>
            📝 {ticket.notes}
          </div>
        )}
        <div style={{ textAlign:"center", fontSize:10.5, color:"var(--txd)", marginTop:6, lineHeight:1.6 }}>
          You'll be alerted when your table is called<br/>Please stay nearby the restaurant
        </div>
      </div>
      <div style={{ textAlign:"center", marginTop:18 }}>
        <button className="btn btn-o" onClick={() => setCustView("LANDING")}>← Back to Home</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ CUSTOMER VIEW ═══════════════════════════════ */
function CustomerView({ custView, setCustView, sections, crowd, selectedSec, setSelectedSec, joinQueue, newTicket, queue }) {
  return (
    <>
      {custView === "LANDING"  && <LandingScreen setCustView={setCustView} queue={queue}/>}
      {custView === "SECTIONS" && <SectionsScreen sections={sections} crowd={crowd} setCustView={setCustView} selectedSec={selectedSec} setSelectedSec={setSelectedSec}/>}
      {custView === "MAP"      && <EagleEyeMap sections={sections} crowd={crowd} selectedSec={selectedSec} setSelectedSec={setSelectedSec} setCustView={setCustView}/>}
      {custView === "JOIN"     && <JoinForm sections={sections} crowd={crowd} selectedSec={selectedSec} onJoin={joinQueue} setCustView={setCustView}/>}
      {custView === "TICKET"   && newTicket && <TicketScreen ticket={newTicket} setCustView={setCustView}/>}
    </>
  );
}

/* ═══════════════════════════════ DASHBOARD ═══════════════════════════════ */
function DashboardView({ queue, sections, onCall, onSeat, onSkip, onVip, onChangeSec, stats }) {
  const [filter, setFilter]       = useState("All");
  const [editTok, setEditTok]     = useState(null);
  const [search, setSearch]       = useState("");

  const waitBySec = Object.fromEntries(sections.map(s => [
    s.id, queue.filter(e => (e.status==="Waiting"||e.status==="Called") && e.section===s.id).length
  ]));

  let rows = filter === "All" ? queue : queue.filter(e => e.status === filter);
  if (search.trim()) {
    const q = search.toLowerCase();
    rows = rows.filter(e => e.name.toLowerCase().includes(q) || e.token.toLowerCase().includes(q) || e.section.toLowerCase().includes(q));
  }

  return (
    <div className="pg">
      <div className="flex ic jb mb4">
        <div>
          <h2 className="serif" style={{ fontSize:28, fontWeight:700, color:"var(--gold)" }}>Reception Dashboard</h2>
          <p className="txs tmut mt1">Govind Garden · Live Queue Management</p>
        </div>
        <div className="tsm tmut">{timeNow()}</div>
      </div>

      {/* KPI Row */}
      <div className="g4 mb4">
        {[
          { icon:"⏳", label:"Waiting",  val:stats.waitingCount, c:"var(--g5)"    },
          { icon:"📞", label:"Called",   val:stats.calledCount,  c:"var(--goldl)" },
          { icon:"✅", label:"Seated",   val:stats.seatedCount,  c:"#55d98d"      },
          { icon:"⏭",  label:"Skipped",  val:stats.skippedCount, c:"var(--redf)"  },
        ].map(({ icon, label, val, c }) => (
          <div key={label} className="stat-card">
            <div style={{ fontSize:22, marginBottom:7 }}>{icon}</div>
            <div className="serif" style={{ fontSize:38, fontWeight:700, color:c, lineHeight:1 }}>{val}</div>
            <div className="txs tmut fw6 mt1">{label}</div>
          </div>
        ))}
      </div>

      {/* Section live status */}
      <div className="card mb4" style={{ padding:"14px 18px" }}>
        <div className="txs tmut fw7 mb2" style={{ letterSpacing:".09em", textTransform:"uppercase" }}>Section Queue</div>
        <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
          {sections.map(s => (
            <div key={s.id} style={{ padding:"5px 11px", background:waitBySec[s.id]>0?"rgba(45,106,79,.18)":"var(--surf)", border:`1px solid ${waitBySec[s.id]>0?"var(--g2)":"var(--bdr)"}`, borderRadius:8, fontSize:12, display:"flex", alignItems:"center", gap:5 }}>
              <span>{s.emoji}</span>
              <span className="fw6">{s.name}</span>
              {waitBySec[s.id] > 0 && <span className="badge bw" style={{ padding:"1px 5px", fontSize:9 }}>{waitBySec[s.id]}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex ic jb mb3 frow gap2">
        <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
          {["All","Waiting","Called","Arrived","Seated","Skipped"].map(st => (
            <button key={st} className={`btn btn-sm ${filter===st?"btn-p":"btn-o"}`} onClick={() => setFilter(st)}>
              {st} <span style={{ opacity:.65 }}>({st==="All"?queue.length:queue.filter(e=>e.status===st).length})</span>
            </button>
          ))}
        </div>
        <input className="inp" style={{ width:200 }} placeholder="🔍 Search name / token..."
          value={search} onChange={e => setSearch(e.target.value)}/>
      </div>

      {/* Table */}
      <div className="card" style={{ padding:0, overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Token</th><th>Name & Details</th><th>Guests</th>
                <th>Section</th><th>Joined</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign:"center", padding:32, color:"var(--txd)", fontStyle:"italic" }}>No entries match</td></tr>
              )}
              {rows.map(e => {
                const sec = SECTIONS.find(s => s.id === e.section);
                return (
                  <tr key={e.token} className={e.vip ? "vip-row" : ""}>
                    <td>
                      <span className="serif" style={{ fontSize:15, fontWeight:700, color:"var(--gold)" }}>{e.token}</span>
                      {e.vip && <span style={{ marginLeft:4 }}>👑</span>}
                    </td>
                    <td>
                      <div className="fw6" style={{ fontSize:13 }}>{e.name}</div>
                      {e.occasion !== "None" && <div className="txs" style={{ color:"var(--goldl)", marginTop:1 }}>🎊 {e.occasion}</div>}
                      {e.notes && <div className="txs tdim" style={{ marginTop:1 }}>📝 {e.notes}</div>}
                    </td>
                    <td><span className="fw6">{e.guests}</span> <span className="txs tmut">pax</span></td>
                    <td>
                      {editTok === e.token ? (
                        <select className="inp" style={{ padding:"4px 8px", fontSize:12, width:130 }}
                          value={e.section}
                          onChange={ev => { onChangeSec(e.token, ev.target.value); setEditTok(null); }}
                          onBlur={() => setEditTok(null)} autoFocus>
                          {SECTIONS.map(s => <option key={s.id} value={s.id}>{s.emoji} {s.name}</option>)}
                        </select>
                      ) : (
                        <span style={{ cursor:"pointer", fontSize:13 }} title="Click to change section"
                          onClick={() => setEditTok(e.token)}>
                          {sec?.emoji} {e.section} <span className="tdim txs">✎</span>
                        </span>
                      )}
                    </td>
                    <td className="txs tmut">{e.joinTime}</td>
                    <td><StatusBadge s={e.status}/></td>
                    <td>
                      <div className="flex gap1 ic">
                        {e.status === "Waiting" && (
                          <button className="btn btn-sm btn-p" title="Call customer" onClick={() => onCall(e.token)}>📞 Call</button>
                        )}
                        {(e.status === "Called" || e.status === "Arrived") && (
                          <button className="btn btn-sm btn-p" title="Mark seated" onClick={() => onSeat(e.token)}>✅ Seat</button>
                        )}
                        {(e.status === "Waiting" || e.status === "Called") && (
                          <button className="btn btn-sm btn-d" title="Skip" onClick={() => onSkip(e.token)}>⏭</button>
                        )}
                        <button className="btn btn-sm btn-o" title={e.vip?"Remove VIP":"Make VIP"}
                          style={{ color: e.vip ? "var(--gold)" : undefined }}
                          onClick={() => onVip(e.token)}>👑</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ WAITING BOARD ═══════════════════════════════ */
function WaitingBoardView({ queue }) {
  const waiting = queue.filter(e => e.status === "Waiting" || e.status === "Called");
  const called  = queue.filter(e => e.status === "Called");
  return (
    <div className="board-scr">
      <div style={{ textAlign:"center", marginBottom:28 }}>
        <div style={{ fontSize:11, color:"var(--txd)", letterSpacing:".2em", textTransform:"uppercase", marginBottom:7 }}>Govind Garden · PCMC</div>
        <div className="serif" style={{ fontSize:"clamp(32px,7vw,52px)", fontWeight:700, color:"var(--gold)", lineHeight:1 }}>Waiting Board</div>
        <div className="txs tmut mt2">{timeNow()} · {waiting.length} guests in queue</div>
      </div>

      {called.length > 0 && (
        <div style={{ marginBottom:36 }}>
          <div style={{ textAlign:"center", marginBottom:18 }}>
            <span className="badge bc glowAnim" style={{ padding:"7px 20px", fontSize:12, letterSpacing:".1em" }}>
              🔔 NOW CALLING
            </span>
          </div>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            {called.map(e => {
              const sec = SECTIONS.find(s => s.id === e.section);
              return (
                <div key={e.token} className="btoken act pulseAnim" style={{ minWidth:170 }}>
                  <div className="serif" style={{ fontSize:34, fontWeight:700, color:"var(--gold)" }}>{e.token}</div>
                  <div style={{ fontSize:13, marginTop:5 }}>{sec?.emoji} {e.section}</div>
                  <div className="txs tmut mt1">{e.guests} guests</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <div style={{ textAlign:"center", marginBottom:18 }}>
          <span style={{ background:"var(--g1)", border:"1px solid var(--g2)", borderRadius:20, padding:"6px 20px", fontSize:12, fontWeight:700, color:"var(--g5)", letterSpacing:".1em", textTransform:"uppercase" }}>
            ⏳ Queue — {waiting.length} Waiting
          </span>
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
          {waiting.map((e, i) => {
            const sec = SECTIONS.find(s => s.id === e.section);
            return (
              <div key={e.token} className={`btoken ${e.status==="Called"?"act":""}`} style={{ minWidth:130 }}>
                <div style={{ fontSize:10, color:"var(--txd)", marginBottom:3, letterSpacing:".06em" }}>#{i+1}</div>
                <div className="serif" style={{ fontSize:22, fontWeight:700, color:e.status==="Called"?"var(--gold)":"var(--tx)" }}>{e.token}</div>
                <div style={{ fontSize:11, color:"var(--txm)", marginTop:3 }}>{sec?.emoji} {e.section}</div>
                {e.vip && <div style={{ fontSize:10, color:"var(--goldl)", marginTop:2 }}>👑 VIP</div>}
              </div>
            );
          })}
          {waiting.length === 0 && (
            <div style={{ padding:44, color:"var(--txd)", fontSize:15, fontStyle:"italic" }}>No guests currently waiting</div>
          )}
        </div>
      </div>

      <div style={{ marginTop:"auto", paddingTop:32 }}>
        <div style={{ display:"flex", gap:9, justifyContent:"center", flexWrap:"wrap" }}>
          {SECTIONS.map(sec => {
            const cnt = waiting.filter(e => e.section === sec.id).length;
            return (
              <div key={sec.id} style={{ padding:"7px 12px", background:"var(--card)", border:`1px solid ${cnt>0?"var(--g2)":"var(--bdr)"}`, borderRadius:10, fontSize:11.5, textAlign:"center", minWidth:76 }}>
                <div style={{ fontSize:16, marginBottom:2 }}>{sec.emoji}</div>
                <div className="fw7" style={{ fontSize:9, letterSpacing:".06em" }}>{sec.name}</div>
                {cnt > 0
                  ? <div style={{ color:"var(--g5)", fontSize:10, fontWeight:700, marginTop:2 }}>{cnt} waiting</div>
                  : <div className="tdim txs" style={{ marginTop:2 }}>clear</div>
                }
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ ANALYTICS ═══════════════════════════════ */
function AnalyticsView({ queue, sections, crowd }) {
  const total   = queue.length;
  const waiting = queue.filter(e => e.status==="Waiting").length;
  const seated  = queue.filter(e => e.status==="Seated").length;
  const skipped = queue.filter(e => e.status==="Skipped").length;
  const vips    = queue.filter(e => e.vip).length;

  const secCounts = Object.fromEntries(sections.map(s => [s.id, queue.filter(e => e.section===s.id).length]));
  const topSec    = Object.entries(secCounts).sort((a,b) => b[1]-a[1])[0];
  const topSecObj = topSec ? SECTIONS.find(s => s.id===topSec[0]) : null;

  const occCounts = {};
  queue.forEach(e => { occCounts[e.occasion] = (occCounts[e.occasion]||0)+1; });

  const avgWaitPct = total > 0 ? Math.round((seated/total)*100) : 0;

  return (
    <div className="pg">
      <div className="mb4">
        <h2 className="serif" style={{ fontSize:28, fontWeight:700, color:"var(--gold)" }}>Analytics</h2>
        <p className="txs tmut mt1">Tonight's performance at a glance</p>
      </div>

      <div className="g4 mb4">
        {[
          { icon:"👥", label:"Total Guests",    val:total,       c:"var(--g5)"    },
          { icon:"⏳", label:"Now Waiting",     val:waiting,     c:"var(--goldl)" },
          { icon:"✅", label:"Seated Tonight",  val:seated,      c:"#55d98d"      },
          { icon:"👑", label:"VIP Guests",       val:vips,        c:"var(--goldl)" },
        ].map(({ icon, label, val, c }) => (
          <div key={label} className="stat-card">
            <div style={{ fontSize:22, marginBottom:7 }}>{icon}</div>
            <div className="serif" style={{ fontSize:40, fontWeight:700, color:c, lineHeight:1 }}>{val}</div>
            <div className="txs tmut fw6 mt1">{label}</div>
          </div>
        ))}
      </div>

      <div className="g2 mb4">
        <div className="card">
          <div className="txs tmut fw7 mb3" style={{ letterSpacing:".09em", textTransform:"uppercase" }}>Section Distribution</div>
          <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
            {sections.map(s => {
              const cnt = secCounts[s.id] || 0;
              const pct = total > 0 ? Math.round((cnt/total)*100) : 0;
              return (
                <div key={s.id}>
                  <div className="flex ic jb mb1" style={{ fontSize:12 }}>
                    <span>{s.emoji} <strong>{s.name}</strong> <span className="tmut txs">— {s.desc}</span></span>
                    <span className="fw6">{cnt} <span className="tmut txs">guests</span></span>
                  </div>
                  <div className="cbar">
                    <div className="cfill" style={{ width:`${pct}%`, background:"var(--g3)" }}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div className="card">
            <div className="txs tmut fw7 mb3" style={{ letterSpacing:".09em", textTransform:"uppercase" }}>Key Insights</div>
            <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
              {[
                ["🏆","Most Popular", topSecObj ? `${topSecObj.emoji} ${topSec[0]} (${topSec[1]})` : "—"],
                ["⏱","Avg Est. Wait", `~${calcWait(Math.max(1, Math.ceil(waiting/2)))} min`],
                ["📈","Seat Rate",    `${avgWaitPct}%`],
                ["⏭","Skipped",       `${skipped}`],
              ].map(([icon, label, val]) => (
                <div key={label} style={{ padding:"9px 13px", background:"var(--surf)", borderRadius:9, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span className="txs tmut">{icon} {label}</span>
                  <span className="fw7 tsm tgreen">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="txs tmut fw7 mb3" style={{ letterSpacing:".09em", textTransform:"uppercase" }}>Occasion Breakdown</div>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {Object.entries(occCounts).sort((a,b)=>b[1]-a[1]).map(([occ,cnt]) => (
                <div key={occ} style={{ padding:"5px 11px", background:"var(--surf)", border:"1px solid var(--bdr)", borderRadius:20, fontSize:12 }}>
                  {occ==="None"?"Regular":occ} <span className="tgreen fw6">×{cnt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="txs tmut fw7 mb3" style={{ letterSpacing:".09em", textTransform:"uppercase" }}>Live Crowd Levels</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7 }}>
              {sections.map(s => {
                const pct = crowd[s.id] || 0;
                const { label, cls } = crowdStat(pct);
                return (
                  <div key={s.id} style={{ padding:"8px 10px", background:"var(--surf)", borderRadius:8 }}>
                    <div className="flex ic jb">
                      <span style={{ fontSize:12 }}>{s.emoji} {s.name}</span>
                      <span className={`badge ${cls}`} style={{ fontSize:9 }}>{label}</span>
                    </div>
                    <div className="cbar mt1"><div className="cfill" style={{ width:`${pct}%`, background:crowdClr(pct) }}/></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════ APP ═══════════════════════════════ */
export default function App() {
  useEffect(() => { injectStyles(); }, []);

  const [mainView,    setMainView]    = useState("CUSTOMER");
  const [custView,    setCustView]    = useState("LANDING");
  const [queue,       setQueue]       = useState(INIT_QUEUE);
  const [crowd]                       = useState(CROWD_INIT);
  const [callActive,  setCallActive]  = useState(null);   // { token, name, section, total }
  const [countSecs,   setCountSecs]   = useState(180);
  const [selectedSec, setSelectedSec] = useState(null);
  const [newTicket,   setNewTicket]   = useState(null);
  const timerRef  = useRef(null);
  const callRef   = useRef(null);

  // Keep callRef in sync
  useEffect(() => { callRef.current = callActive; }, [callActive]);

  // Start timer when callActive.token changes
  useEffect(() => {
    if (!callActive) { clearInterval(timerRef.current); return; }
    const total = callActive.total || 180;
    setCountSecs(total);
    timerRef.current = setInterval(() => setCountSecs(p => p - 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [callActive?.token]); // eslint-disable-line

  // Auto-skip on expiry
  useEffect(() => {
    if (callRef.current && countSecs <= 0) {
      clearInterval(timerRef.current);
      const tok = callRef.current.token;
      setQueue(q => q.map(e => e.token===tok ? { ...e, status:"Skipped" } : e));
      setCallActive(null);
    }
  }, [countSecs]);

  const callCustomer = (token) => {
    const entry = queue.find(e => e.token === token);
    if (!entry) return;
    setQueue(q => q.map(e => e.token===token ? { ...e, status:"Called" } : e));
    setCallActive({ token, name:entry.name, section:entry.section, total:180 });
  };

  const handleCallResp = (action) => {
    const ca = callRef.current;
    if (!ca) return;
    clearInterval(timerRef.current);
    if (action === "coming") {
      setQueue(q => q.map(e => e.token===ca.token ? { ...e, status:"Arrived" } : e));
      setCallActive(null);
    } else if (action === "need2") {
      // Extend with 2 min without closing popup
      setCallActive(prev => prev ? { ...prev, total:120 } : null);
      setCountSecs(120);
      timerRef.current = setInterval(() => setCountSecs(p => p - 1), 1000);
    } else {
      setQueue(q => q.map(e => e.token===ca.token ? { ...e, status:"Skipped" } : e));
      setCallActive(null);
    }
  };

  const joinQueue = (formData) => {
    let section = formData.section;
    if (section === "FASTEST") {
      const cnt = Object.fromEntries(SECTIONS.map(s => [s.id, 0]));
      queue.filter(e => e.status==="Waiting"||e.status==="Called").forEach(e => { cnt[e.section]=(cnt[e.section]||0)+1; });
      section = Object.entries(cnt).sort((a,b) => a[1]-b[1])[0][0];
    }
    const inSec = queue.filter(e => (e.status==="Waiting"||e.status==="Called") && e.section===section).length;
    const ticket = {
      token:    genToken(),
      name:     formData.name.trim(),
      phone:    formData.phone.trim(),
      guests:   parseInt(formData.guests)||1,
      section,
      occasion: formData.occasion||"None",
      notes:    formData.notes||"",
      joinTime: timeNow(),
      status:   "Waiting",
      vip:      false,
      queuePos: inSec+1,
      waitMins: calcWait(inSec+1),
    };
    setQueue(q => {
      // VIP-first, else append in order
      const base = [...q, ticket];
      return base.sort((a,b) => {
        if (a.vip !== b.vip) return a.vip ? -1 : 1;
        const ord = { Waiting:0, Called:1, Arrived:2, Seated:3, Skipped:4 };
        return (ord[a.status]??5)-(ord[b.status]??5);
      });
    });
    setNewTicket(ticket);
    setCustView("TICKET");
  };

  const sortedQ = [...queue].sort((a,b) => {
    if (a.vip !== b.vip) return a.vip ? -1 : 1;
    const ord = { Waiting:0, Called:1, Arrived:2, Seated:3, Skipped:4 };
    return (ord[a.status]??5)-(ord[b.status]??5);
  });

  const stats = {
    waitingCount: queue.filter(e => e.status==="Waiting").length,
    calledCount:  queue.filter(e => e.status==="Called").length,
    seatedCount:  queue.filter(e => e.status==="Seated").length,
    skippedCount: queue.filter(e => e.status==="Skipped").length,
  };

  const navItems = [
    { id:"CUSTOMER",  icon:"👤", label:"Customer"      },
    { id:"DASHBOARD", icon:"📋", label:"Dashboard",  badge:stats.waitingCount },
    { id:"BOARD",     icon:"📺", label:"Waiting Board" },
    { id:"ANALYTICS", icon:"📊", label:"Analytics"     },
  ];

  return (
    <div className="root">
      <nav className="nav">
        <div className="logo">
          🌿 Govind Garden
          <span className="logo-sub">PCMC · TABLE MGT</span>
        </div>
        <div className="tabs">
          {navItems.map(({ id, icon, label, badge }) => (
            <button key={id} className={`tab ${mainView===id?"on":""}`} onClick={() => setMainView(id)}>
              {icon}
              <span className="tlabel">{label}</span>
              {badge > 0 && (
                <span style={{ background:"var(--g2)", color:"#fff", borderRadius:9, padding:"1px 5px", fontSize:10 }}>
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {mainView === "CUSTOMER"  && (
        <CustomerView
          custView={custView} setCustView={setCustView}
          sections={SECTIONS} crowd={crowd}
          selectedSec={selectedSec} setSelectedSec={setSelectedSec}
          joinQueue={joinQueue} newTicket={newTicket} queue={queue}
        />
      )}
      {mainView === "DASHBOARD" && (
        <DashboardView
          queue={sortedQ} sections={SECTIONS}
          onCall={callCustomer}
          onSeat={tok => setQueue(q => q.map(e => e.token===tok ? { ...e, status:"Seated" } : e))}
          onSkip={tok => setQueue(q => q.map(e => e.token===tok ? { ...e, status:"Skipped" } : e))}
          onVip={tok  => setQueue(q => q.map(e => e.token===tok ? { ...e, vip:!e.vip } : e))}
          onChangeSec={(tok,sec) => setQueue(q => q.map(e => e.token===tok ? { ...e, section:sec } : e))}
          stats={stats}
        />
      )}
      {mainView === "BOARD"     && <WaitingBoardView queue={queue}/>}
      {mainView === "ANALYTICS" && <AnalyticsView queue={queue} sections={SECTIONS} crowd={crowd}/>}

      {callActive && (
        <CallPopup ca={callActive} secs={countSecs} onResp={handleCallResp}/>
      )}
    </div>
  );
}
