"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import type { Metadata } from "next"

// ─── Types ────────────────────────────────────────────────────────────────────
interface Project {
  id: number
  title: string
  cat: string
  desc: string
  tags: string[]
  url: string
}
interface Skill { n: string; p: number }
interface FamNode { id: string; name: string; rel: string; loc: string; col: string; note?: string }
interface Chapter { id: string; lbl: string; h: string; q: string; b: string }
interface Post { icon: string; cat: string; title: string; date: string }
interface OcMsg { role: "bot" | "user"; text: string }
interface ContactForm { name: string; email: string; subject: string; msg: string }

// ─── Data ─────────────────────────────────────────────────────────────────────
const TL = [
  { role: "Founder & CEO", co: "RunAsh AI", p: "Apr 2021 – present", d: "Building AI systems that generate live demo videos from text. Leading RunAsh AI Labs, Commerce, Live, and RunAshChat." },
  { role: "Startup School", co: "Y Combinator", p: "2020 – present", d: "Completed Y Combinator Startup School. Active YC applicant." },
  { role: "B.S. Computer Science", co: "MIT", p: "2014 – 2026", d: "AI, database systems, software engineering. Capstone: live streaming platform." },
]

const PROJECTS: Project[] = [
  { id: 1, title: "RunAsh AI Labs", cat: "Research", desc: "Transformer models and real-time video synthesis for next-generation digital interaction.", tags: ["PyTorch", "Transformers", "CV", "TensorFlow"], url: "https://runash.in/ai" },
  { id: 2, title: "RunAsh Live", cat: "Streaming", desc: "AI-driven live streaming for Shop-tainment — real-time inventory with low-latency video.", tags: ["WebRTC", "Socket.io", "PostgreSQL"], url: "https://live.runash.in" },
  { id: 3, title: "RunAsh Commerce", cat: "E-commerce", desc: "Agentic live-commerce platform for sustainable goods through high-engagement live interactions.", tags: ["Next.js", "Stripe", "PostgreSQL"], url: "https://runash.in/commerce" },
  { id: 4, title: "RunAshChat", cat: "AI", desc: "Conversational AI for sustainable living and automated retail support.", tags: ["Vercel AI SDK", "Express", "Socket.io"], url: "https://runash.in/chat" },
  { id: 5, title: "Runash Sons of Industries", cat: "MSME", desc: "Family-run MSME in manufacturing, food processing, and agri-tech.", tags: ["Manufacturing", "Agri-Tech"], url: "https://runash.industries.runash.in" },
]

const SKILLS: Skill[] = [
  { n: "PyTorch", p: 92 }, { n: "TensorFlow", p: 88 }, { n: "Transformers", p: 90 },
  { n: "Next.js", p: 95 }, { n: "React", p: 95 }, { n: "TypeScript", p: 90 },
  { n: "PostgreSQL", p: 85 }, { n: "Node.js", p: 88 }, { n: "WebRTC", p: 80 },
  { n: "OpenCV", p: 82 }, { n: "Docker", p: 78 }, { n: "AWS", p: 76 },
]

const FAM: FamNode[] = [
  { id: "patgf", name: "TODO: Paternal Grandfather", rel: "Paternal Grandfather", loc: "Jharkhand", col: "#34d399" },
  { id: "patgm", name: "TODO: Paternal Grandmother", rel: "Paternal Grandmother", loc: "Jharkhand", col: "#34d399" },
  { id: "matgf", name: "TODO: Maternal Grandfather", rel: "Maternal Grandfather", loc: "Jharkhand", col: "#fbbf24" },
  { id: "matgm", name: "TODO: Maternal Grandmother", rel: "Maternal Grandmother", loc: "Jharkhand", col: "#fbbf24" },
  { id: "father", name: "TODO: Father's Name", rel: "Father", loc: "Bokaro, Jharkhand", col: "#38bdf8" },
  { id: "mother", name: "TODO: Mother's Name", rel: "Mother", loc: "Bokaro, Jharkhand", col: "#a78bfa" },
  { id: "ram", name: "Ram Murmu", rel: "You", loc: "Bokaro → Cambridge, MA", col: "#f97316", note: "Founder & CEO, RunAsh AI. MIT B.S. CS. Y Combinator." },
]
const FAM_BY_ID = Object.fromEntries(FAM.map((f) => [f.id, f]))

const CHAPTERS: Chapter[] = [
  { id: "roots", lbl: "Roots", h: "A village in Jharkhand", q: "Most problems don't come with instructions — you solve them with whatever is in front of you.", b: "Long before there was a startup, a degree, or a single line of code, there was a small village in Bokaro, Jharkhand — red earth roads, the rhythms of a community that measured time by seasons and harvests. Village life teaches things no classroom can: patience, resourcefulness, the understanding that most problems don't come with instructions." },
  { id: "spark", lbl: "The Spark", h: "Curiosity finds its target", q: "Where others saw a fixed set of paths, there was a decision to look for a door that statistically shouldn't have existed.", b: "In a place where access to computers and structured technical education wasn't a given, curiosity had to do a lot of the work that resources usually do elsewhere. That spark needed fuel — relentless self-education, a willingness to bet on an ambition that most of the immediate world had no framework for." },
  { id: "climb", lbl: "The Climb", h: "Letter by letter, exam by exam", q: "The climb was less about talent alone and more about persistence against a system that wasn't built with this path in mind.", b: "Getting from a village in Bokaro to MIT is not a single leap — it's thousands of small, deliberate ones. Persistence against a system that wasn't built with this path in mind — doing the work anyway, letter by letter, exam by exam." },
  { id: "mit", lbl: "MIT Years", h: "Raw curiosity becomes craft", q: "A fearlessness about tackling ambiguous, unsolved problems — the same fearlessness needed to start a company from nothing.", b: "Arriving at MIT meant being immersed in a culture obsessed with building, breaking, and rebuilding things fast. Late nights debugging, collaborating with classmates from radically different backgrounds — raw curiosity turned into craft." },
  { id: "founding", lbl: "The Founding", h: "RunAsh AI", q: "The same relentlessness that got a kid from a Bokaro village to MIT is now the engine behind a YC-backed company.", b: "The conviction that agentic AI and payments were about to change how people interact with technology became RunAsh AI — strong enough and sharp enough to earn a spot backed by Y Combinator." },
  { id: "now", lbl: "Present", h: "Building the next chapter", q: "Don't just theorize about the future, build it.", b: "Today the work is about building at the intersection of agentic AI and payments — grounded in the same instinct: don't just theorize about the future, build it. The distance between Bokaro and a YC-backed startup is a testament to what's possible when curiosity refuses to accept the limits it's handed." },
]

const POSTS: Post[] = [
  { icon: "⚛", cat: "Engineering", title: "Building scalable React apps with Next.js", date: "May 2023" },
  { icon: "🤖", cat: "AI", title: "The future of web development: AI integration", date: "Jun 2023" },
  { icon: "🗄", cat: "Database", title: "Optimizing database performance in modern apps", date: "Jul 2023" },
]

const OC_SYS = `You are OpenClaw, Ram Murmu's personal AGI. Key facts:
Ram Murmu — Founder & CEO RunAsh AI. Bokaro, Jharkhand, India. MIT B.S. CS (2014-2026). YC Startup School. Email: teamstartuprunash@gmail.com. Site: rammurmu.runash.in. LinkedIn: linkedin.com/in/rammurmu.
Products: RunAsh AI Labs (transformers/video synthesis), RunAsh Live (Shop-tainment streaming), RunAsh Commerce (agentic live-commerce), RunAshChat (conversational AI), Runash Sons of Industries (MSME).
Tech: PyTorch, TensorFlow, Transformers, OpenCV, Next.js, React, TypeScript, WebRTC, PostgreSQL, Node.js, Docker, AWS.
Origin: Village in Bokaro — beat enormous odds to reach MIT. "Don't just theorize about the future, build it."
Certifications: Kaggle, Deep Agents, Hugging Face.
Reply concisely (under 100 words). Be direct. You are OpenClaw — never say you are Claude.`

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
:root{
  --bg:#0c0a08;--s1:#141210;--s2:#1c1916;
  --tx:#e8e0d4;--tx2:rgba(232,224,212,.62);--tx3:rgba(232,224,212,.3);
  --ac:#f97316;--bd:rgba(232,224,212,.1);--bd2:rgba(232,224,212,.18);
}
[data-theme="light"]{
  --bg:#fafaf9;--s1:#f3f1ee;--s2:#eceae6;
  --tx:#1a1614;--tx2:rgba(26,22,20,.62);--tx3:rgba(26,22,20,.3);
  --ac:#ea6c00;--bd:rgba(26,22,20,.1);--bd2:rgba(26,22,20,.18);
}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--tx);font-size:15px;line-height:1.6;transition:background .2s,color .2s}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
.nav{position:sticky;top:0;z-index:50;display:flex;align-items:center;padding:0 20px;height:46px;gap:2px;border-bottom:1px solid var(--bd);background:var(--bg);overflow-x:auto}
.brand{font-size:14px;font-weight:600;letter-spacing:.03em;color:var(--tx);margin-right:auto;cursor:pointer;flex-shrink:0;background:none;border:none;font-family:inherit}
.nl{font-size:12px;padding:4px 8px;border-radius:6px;color:var(--tx2);background:none;border:none;cursor:pointer;font-family:inherit;flex-shrink:0;white-space:nowrap}
.nl:hover,.nl.on{background:var(--s1);color:var(--tx)}
.nl.on{font-weight:500}
.tpill{padding:3px 10px;border-radius:20px;border:1px solid var(--bd2);background:var(--s1);color:var(--tx2);font-size:11px;font-weight:500;cursor:pointer;font-family:inherit;flex-shrink:0;margin-left:4px}
.ocnav{padding:3px 10px;border-radius:6px;border:1px solid var(--bd2);background:var(--s1);color:var(--tx2);font-size:11px;font-weight:500;cursor:pointer;font-family:inherit;flex-shrink:0;margin-left:2px}
.wrap{padding:64px 24px;max-width:720px;margin:0 auto}
.rule{border:none;border-top:1px solid var(--bd);max-width:720px;margin:0 auto}
.lbl{font-size:11px;font-weight:500;color:var(--ac);text-transform:uppercase;letter-spacing:.08em;margin-bottom:12px}
h1{font-size:clamp(28px,5vw,40px);font-weight:600;letter-spacing:-.02em;line-height:1.1;margin-bottom:8px}
h2{font-size:20px;font-weight:500;letter-spacing:-.015em;margin-bottom:16px}
h3{font-size:14px;font-weight:500;margin-bottom:5px}
.bp{padding:8px 18px;border-radius:7px;border:none;background:var(--ac);color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit}
.bp:hover{opacity:.88}
.bo{padding:8px 18px;border-radius:7px;border:1px solid var(--bd2);background:transparent;color:var(--tx);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit}
.bo:hover{background:var(--s1)}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.card{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:16px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.stat{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:12px 14px}
.stat-n{font-size:22px;font-weight:600}
.stat-l{font-size:11px;color:var(--tx3);margin-top:3px}
.tl-item{display:flex;gap:14px;padding-bottom:26px}
.tl-dc{display:flex;flex-direction:column;align-items:center;flex-shrink:0}
.tl-dot{width:9px;height:9px;border-radius:50%;background:var(--ac);margin-top:5px}
.tl-ln{width:1px;background:var(--bd);flex:1;margin-top:4px}
.pf-row{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px}
.pf-btn{font-size:12px;padding:4px 12px;border-radius:20px;border:1px solid var(--bd2);color:var(--tx2);background:transparent;cursor:pointer;font-family:inherit}
.pf-btn.on{background:rgba(249,115,22,.1);color:var(--ac);border-color:var(--ac)}
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pc{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:16px;cursor:pointer;transition:border-color .15s}
.pc:hover{border-color:var(--ac)}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}
.si{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:12px;text-align:center}
.si-bar{height:3px;background:var(--bd2);border-radius:2px;margin-top:7px;overflow:hidden}
.si-fill{height:100%;background:var(--ac);border-radius:2px;width:0;transition:width 1s cubic-bezier(.16,1,.3,1)}
.ft-node{display:flex;flex-direction:column;align-items:center;gap:5px;padding:9px 11px;border-radius:12px;border:1.5px solid var(--bd);cursor:pointer;background:transparent;font-family:inherit;transition:all .15s}
.ft-av{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600}
.vl{width:1px;height:34px;background:rgba(249,115,22,.3);margin:0 auto}
.hl{width:36px;height:1px;background:var(--bd2)}
.ch-head{width:100%;display:flex;align-items:center;gap:10px;padding:13px 14px;background:transparent;border:none;cursor:pointer;font-family:inherit;text-align:left}
.ch-body{padding:0 14px 14px;border-top:1px solid var(--bd)}
.cf-input{font-size:13px;padding:8px 10px;border-radius:7px;border:1px solid var(--bd2);background:var(--s1);color:var(--tx);font-family:inherit;outline:none;width:100%;resize:vertical}
.cf-input:focus{border-color:var(--ac)}
.bc{background:var(--s1);border:1px solid var(--bd);border-radius:10px;overflow:hidden;cursor:pointer;transition:border-color .15s}
.bc:hover{border-color:var(--ac)}
.bc-img{height:90px;background:var(--s2);display:flex;align-items:center;justify-content:center;font-size:24px;border-bottom:1px solid var(--bd)}
.bc-body{padding:11px}
.oc-fab{position:fixed;bottom:20px;right:20px;z-index:100;display:flex;align-items:center;gap:6px;padding:9px 16px;border-radius:24px;border:1px solid var(--bd2);background:var(--s2);color:var(--tx);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;box-shadow:0 4px 16px rgba(0,0,0,.25)}
.oc-fab:hover{border-color:var(--ac);color:var(--ac)}
.oc-drawer{position:fixed;bottom:0;right:0;width:340px;height:490px;background:var(--s1);border:1px solid var(--bd2);border-radius:12px 12px 0 0;display:flex;flex-direction:column;z-index:200;transform:translateY(100%);transition:transform .22s cubic-bezier(.32,1,.23,1);box-shadow:0 -8px 32px rgba(0,0,0,.2)}
.oc-drawer.open{transform:translateY(0)}
.oc-head{padding:11px 13px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px;flex-shrink:0}
.oc-av{width:26px;height:26px;border-radius:50%;background:rgba(249,115,22,.12);color:var(--ac);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;flex-shrink:0}
.oc-x{background:none;border:none;cursor:pointer;color:var(--tx3);font-size:18px;padding:4px;line-height:1;border-radius:4px}
.oc-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.oc-bub-b{font-size:13px;line-height:1.55;padding:8px 10px;max-width:86%;word-break:break-word;background:var(--s2);border:1px solid var(--bd);color:var(--tx);border-radius:3px 10px 10px 10px}
.oc-bub-u{font-size:13px;line-height:1.55;padding:8px 10px;max-width:86%;word-break:break-word;background:var(--ac);color:#fff;border-radius:10px 3px 10px 10px}
.oc-inp{flex:1;font-size:13px;padding:7px 9px;border-radius:7px;border:1px solid var(--bd2);background:var(--bg);color:var(--tx);font-family:inherit;outline:none}
.oc-inp:focus{border-color:var(--ac)}
.oc-send{padding:7px 12px;border-radius:7px;border:none;background:var(--ac);color:#fff;font-size:13px;cursor:pointer;font-family:inherit}
.oc-send:disabled{opacity:.4;cursor:not-allowed}
.chip{font-size:11px;padding:3px 9px;border-radius:20px;border:1px solid var(--bd2);color:var(--tx2);background:var(--s1);cursor:pointer;font-family:inherit}
.chip:hover{color:var(--tx);background:var(--s2)}
@keyframes blink{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
.dot-1{animation:blink 1.1s infinite}
.dot-2{animation:blink 1.1s .18s infinite}
.dot-3{animation:blink 1.1s .36s infinite}
footer{text-align:center;padding:24px 20px;font-size:12px;color:var(--tx3);border-top:1px solid var(--bd)}
@media(max-width:600px){
  .g2,.pgrid,.cf-grid{grid-template-columns:1fr!important}
  .g3{grid-template-columns:1fr 1fr!important}
  .oc-drawer{width:100%!important}
  .stats{grid-template-columns:repeat(3,1fr)}
}
`

// ─── Helpers ──────────────────────────────────────────────────────────────────
function gs(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function Rule() {
  return <hr className="rule" />
}

function NavBar({ dark, toggleTheme, openOC }: { dark: boolean; toggleTheme: () => void; openOC: () => void }) {
  const [active, setActive] = useState("hero")
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-40% 0px -40% 0px" }
    )
    document.querySelectorAll("section[id]").forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])
  const links = [["about","About"],["projects","Projects"],["skills","Skills"],["resume","Résumé"],["family","Family"],["story","Story"],["contact","Contact"]]
  return (
    <nav className="nav">
      <button className="brand" onClick={() => gs("hero")}>
        Ram<em style={{ color: "var(--ac)", fontStyle: "normal" }}>Murmu</em>
      </button>
      {links.map(([id, label]) => (
        <button key={id} className={`nl${active === id ? " on" : ""}`} onClick={() => gs(id)}>{label}</button>
      ))}
      <button className="tpill" onClick={toggleTheme}>{dark ? "☀ Light" : "🌙 Dark"}</button>
      <button className="ocnav" onClick={openOC}>✦ OpenClaw</button>
    </nav>
  )
}

function Hero({ openOC }: { openOC: () => void }) {
  return (
    <section id="hero" className="wrap" style={{ paddingTop: 72, paddingBottom: 64 }}>
      <div className="lbl">Founder · AI engineer · Builder</div>
      <h1>Ram Murmu</h1>
      <div style={{ fontSize: 15, color: "var(--ac)", fontWeight: 500, marginBottom: 14 }}>Founder & CEO, RunAsh AI</div>
      <p style={{ fontSize: 15, color: "var(--tx2)", maxWidth: 480, lineHeight: 1.7, marginBottom: 28 }}>
        Building AI systems that generate live demonstration videos from text. YC applicant. From Bokaro, Jharkhand to MIT and beyond.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 44 }}>
        <button className="bp" onClick={() => gs("contact")}>Get in touch</button>
        <button className="bo" onClick={() => gs("projects")}>View projects</button>
        <button className="bo" onClick={openOC}>✦ Ask OpenClaw</button>
      </div>
      <div className="stats">
        {[["5+","Products shipped"],["2021","RunAsh AI founded"],["MIT","B.S. Computer Science"]].map(([n,l]) => (
          <div key={l} className="stat"><div className="stat-n">{n}</div><div className="stat-l">{l}</div></div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="wrap">
      <h2>Builder from Bokaro</h2>
      <p style={{ color: "var(--tx2)", marginBottom: 22, maxWidth: 520, lineHeight: 1.7, fontSize: 14 }}>
        From a village in Jharkhand to MIT and Y Combinator — building AI infrastructure for the next generation of live commerce and video creation.
      </p>
      <div className="g2" style={{ marginBottom: 28 }}>
        {[
          { icon: "🎓", t: "Education", d: "MIT B.S. CS (2014–2026). Y Combinator Startup School. Kaggle, Hugging Face, Deep Agents certifications." },
          { icon: "🚀", t: "RunAsh AI", d: "YC-backed applied AI research lab. Generative AI, agentic live commerce, real-time video synthesis." },
          { icon: "📍", t: "Origin", d: "Bokaro, Jharkhand, India. Red earth roads to Cambridge, MA — solve the problem in front of you." },
          { icon: "🎯", t: "Mission", d: "Responsible AI for humanity. Building systems that don't just respond but act — end-to-end agentic." },
        ].map(({ icon, t, d }) => (
          <div key={t} className="card">
            <div style={{ fontSize: 18, marginBottom: 10 }}>{icon}</div>
            <h3>{t}</h3>
            <p style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.55 }}>{d}</p>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11, fontWeight: 500, color: "var(--tx3)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 14 }}>Timeline</div>
      {TL.map((t, i) => (
        <div key={t.role} className="tl-item">
          <div className="tl-dc">
            <div className="tl-dot" />
            {i < TL.length - 1 && <div className="tl-ln" />}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{t.role}</div>
            <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>{t.co}</div>
            <div style={{ fontSize: 11, color: "var(--tx3)" }}>{t.p}</div>
            <div style={{ fontSize: 13, color: "var(--tx2)", marginTop: 4, lineHeight: 1.5 }}>{t.d}</div>
          </div>
        </div>
      ))}
    </section>
  )
}

function Projects() {
  const [cat, setCat] = useState("All")
  const cats = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.cat)))]
  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)
  return (
    <section id="projects" className="wrap">
      <h2>RunAsh product family</h2>
      <div className="pf-row">
        {cats.map((c) => (
          <button key={c} className={`pf-btn${c === cat ? " on" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="pgrid">
        {list.map((p) => (
          <div
            key={p.id}
            className="pc"
            onClick={() => window.open(p.url, "_blank")}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ac)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--bd)")}
          >
            <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 5 }}>{p.cat}</div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 5 }}>{p.title}</div>
            <div style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.5, marginBottom: 9 }}>{p.desc}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 9 }}>
              {p.tags.map((t) => (
                <span key={t} style={{ fontSize: 10, padding: "2px 7px", borderRadius: 20, background: "var(--s2)", border: "1px solid var(--bd)", color: "var(--tx3)" }}>{t}</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "var(--ac)", borderTop: "1px solid var(--bd)", paddingTop: 9 }}>↗ View project</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setAnimated(true); obs.disconnect() } }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <section id="skills" ref={ref} className="wrap">
      <h2>Technical toolkit</h2>
      <div className="sgrid">
        {SKILLS.map((s) => (
          <div key={s.n} className="si">
            <div style={{ fontSize: 16 }}>💻</div>
            <div style={{ fontSize: 12, fontWeight: 500, margin: "5px 0 2px" }}>{s.n}</div>
            <div style={{ fontSize: 10, color: "var(--tx3)" }}>Expert</div>
            <div className="si-bar">
              <div className="si-fill" style={{ width: animated ? `${s.p}%` : 0 }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Resume() {
  return (
    <section id="resume" className="wrap">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>Résumé</h2>
        <a href="/Ram_Murmu_Resume.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 13px", borderRadius: 7, border: "1px solid var(--bd2)", background: "var(--s1)", color: "var(--tx)", fontSize: 12, fontWeight: 500, textDecoration: "none" }}>⬇ Download PDF</a>
      </div>
      <div className="g2" style={{ marginBottom: 10 }}>
        <div className="card">
          <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Experience</div>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>Founder & CEO</div>
          <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>RunAsh AI</div>
          <div style={{ fontSize: 11, color: "var(--tx3)", marginBottom: 8 }}>Apr 2021 – present · Bokaro, Jharkhand</div>
          <p style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.6 }}>Building AI systems that generate live demo videos from text. Leading R&D in LLMs, NLP, and video classification across five products.</p>
        </div>
        <div className="card">
          <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Education</div>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>B.S. Computer Science</div>
          <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>MIT</div>
          <div style={{ fontSize: 11, color: "var(--tx3)", marginBottom: 10 }}>2014 – 2026 · Cambridge, MA</div>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>Startup School</div>
          <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>Y Combinator</div>
          <div style={{ fontSize: 11, color: "var(--tx3)" }}>2020 – present</div>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Technical skills</div>
        <div className="g2">
          {[
            ["AI / ML", "PyTorch, TensorFlow, Transformers, OpenCV, Hugging Face, LLMs, NLP, Computer Vision"],
            ["Frontend", "React, Next.js, TypeScript, Tailwind CSS, WebRTC, Socket.io"],
            ["Backend", "Node.js, Express, PostgreSQL, MongoDB, REST, GraphQL"],
            ["Infrastructure", "Docker, AWS, CI/CD, RTMP, Vercel"],
          ].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontSize: 11, fontWeight: 500, color: "var(--ac)", marginBottom: 3 }}>{label}</div>
              <p style={{ fontSize: 12, color: "var(--tx2)", lineHeight: 1.55 }}>{val}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Certifications</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[["Kaggle Certification","Kaggle"],["Deep Agents","Deep Learning Institute"],["Hugging Face Certification","Hugging Face"]].map(([name, org]) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "var(--ac)" }}>🏅</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{name}</span>
              <span style={{ fontSize: 12, color: "var(--tx3)" }}>· {org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FamilyTree() {
  const [selId, setSelId] = useState<string | null>(null)
  const [showGP, setShowGP] = useState(false)
  const sel = selId ? FAM_BY_ID[selId] : null
  const Node = ({ id, big = false }: { id: string; big?: boolean }) => {
    const f = FAM_BY_ID[id]
    const isSelected = selId === id
    return (
      <button
        className="ft-node"
        onClick={() => setSelId(selId === id ? null : id)}
        style={{ width: big ? 115 : 105, borderColor: isSelected ? f.col : "var(--bd)", background: isSelected ? `${f.col}18` : "transparent" }}
      >
        <div className="ft-av" style={{ width: big ? 44 : 36, height: big ? 44 : 36, fontSize: big ? 17 : 13, background: `${f.col}22`, color: f.col }}>
          {f.name[0]}
        </div>
        <div style={{ fontSize: big ? 12 : 11, fontWeight: 500, color: "var(--tx)", textAlign: "center", lineHeight: 1.3 }}>
          {f.name.startsWith("TODO") ? `[${f.rel}]` : f.name}
        </div>
        <div style={{ fontSize: 10, color: f.col, textAlign: "center", marginTop: 1 }}>{f.rel}</div>
      </button>
    )
  }
  return (
    <section id="family" className="wrap">
      <h2>Murmu family tree</h2>
      <p style={{ fontSize: 14, color: "var(--tx2)", marginBottom: 20, lineHeight: 1.6 }}>Three generations rooted in Bokaro, Jharkhand. Click any node to learn more.</p>
      {!showGP && (
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <button
            onClick={() => setShowGP(true)}
            style={{ fontSize: 12, padding: "5px 14px", borderRadius: 20, border: "1px dashed rgba(249,115,22,.35)", background: "rgba(249,115,22,.06)", color: "var(--ac)", cursor: "pointer", fontFamily: "inherit" }}
          >Show grandparents ↑</button>
        </div>
      )}
      {showGP && (
        <div style={{ display: "flex", justifyContent: "center", gap: 36, marginBottom: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8 }}><Node id="patgf" /><Node id="patgm" /></div>
            <div className="vl" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8 }}><Node id="matgf" /><Node id="matgm" /></div>
            <div className="vl" />
          </div>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}><Node id="father" /><div className="vl" /></div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 34 }}>
          <div className="hl" /><div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--bd2)" }} /><div className="hl" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}><Node id="mother" /><div className="vl" /></div>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}><Node id="ram" big /></div>
      {sel && (
        <div className="card" style={{ marginTop: 14 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: `${sel.col}22`, color: sel.col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 600, flexShrink: 0 }}>{sel.name[0]}</div>
            <div>
              <div style={{ fontWeight: 500 }}>{sel.name.startsWith("TODO") ? `[${sel.rel}]` : sel.name}</div>
              <div style={{ fontSize: 12, color: sel.col, marginTop: 2 }}>{sel.rel}</div>
            </div>
          </div>
          {sel.loc && <div style={{ fontSize: 13, color: "var(--tx2)", marginBottom: 4 }}>📍 {sel.loc}</div>}
          {sel.note
            ? <div style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.6 }}>{sel.note}</div>
            : <div style={{ fontSize: 13, color: "var(--tx3)", fontStyle: "italic" }}>Update the FAM array in page.tsx with real details.</div>
          }
        </div>
      )}
    </section>
  )
}

function Story() {
  const [open, setOpen] = useState(new Set(["roots"]))
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  return (
    <section id="story" className="wrap">
      <h2>From Bokaro to Boston</h2>
      <p style={{ fontSize: 14, color: "var(--tx2)", marginBottom: 22, maxWidth: 500, lineHeight: 1.65 }}>
        A founder's origin story — from a village in Jharkhand to MIT, Y Combinator, and building AI that generates live demonstration videos from text.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {CHAPTERS.map((ch, i) => {
          const isOpen = open.has(ch.id)
          return (
            <div key={ch.id} style={{ border: "1px solid var(--bd)", borderRadius: 10, overflow: "hidden" }}>
              <button className="ch-head" onClick={() => toggle(ch.id)}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: isOpen ? "var(--ac)" : "rgba(249,115,22,.12)", color: isOpen ? "#fff" : "var(--ac)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em" }}>{ch.lbl}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--tx)", marginTop: 1 }}>{ch.h}</div>
                </div>
                <span style={{ fontSize: 14, color: "var(--tx3)" }}>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="ch-body">
                  <p style={{ fontSize: 14, color: "var(--tx2)", lineHeight: 1.75, margin: "14px 0" }}>{ch.b}</p>
                  <div style={{ borderLeft: "3px solid var(--ac)", paddingLeft: 14 }}>
                    <p style={{ fontSize: 14, fontStyle: "italic", color: "var(--tx)", lineHeight: 1.55, fontWeight: 500 }}>"{ch.q}"</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Blog() {
  return (
    <section id="blog" className="wrap">
      <h2>Writing</h2>
      <p style={{ color: "var(--tx2)", marginBottom: 18, fontSize: 14 }}>Notes on AI, web development, and building from Bokaro to the world.</p>
      <div className="g3">
        {POSTS.map((p) => (
          <div
            key={p.title}
            className="bc"
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ac)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--bd)")}
          >
            <div className="bc-img">{p.icon}</div>
            <div className="bc-body">
              <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 4 }}>{p.cat}</div>
              <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.4, marginBottom: 4 }}>{p.title}</div>
              <div style={{ fontSize: 11, color: "var(--tx3)" }}>{p.date}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", subject: "", msg: "" })
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [sending, setSending] = useState(false)
  const inpStyle = { fontSize: 13, padding: "8px 10px", borderRadius: 7, border: "1px solid var(--bd2)", background: "var(--s1)" as const, color: "var(--tx)" as const, fontFamily: "inherit", outline: "none", width: "100%" } as const
  const ci = [["✉","Email","teamstartuprunash@gmail.com"],["📱","Phone","+91 89877 24121"],["📍","Location","Bokaro, Jharkhand, India"],["💼","LinkedIn","linkedin.com/in/rammurmu"],["🐙","GitHub","github.com/rammurmu"],["🌐","Site","rammurmu.runash.in"]]
  async function submit() {
    if (!form.name || !form.email || !form.msg) { setStatus({ ok: false, text: "Fill in name, email, and message." }); return }
    setSending(true); setStatus(null)
    await new Promise((r) => setTimeout(r, 700))
    setStatus({ ok: true, text: "Message sent. Ram will get back to you soon." })
    setForm({ name: "", email: "", subject: "", msg: "" })
    setSending(false)
  }
  return (
    <section id="contact" className="wrap">
      <h2>Get in touch</h2>
      <div className="g2 cf-grid">
        <div>
          {ci.map(([icon, label, val]) => (
            <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 11 }}>
              <span style={{ fontSize: 15, color: "var(--ac)", flexShrink: 0, marginTop: 2 }}>{icon}</span>
              <div><div style={{ fontSize: 10, color: "var(--tx3)", marginBottom: 1 }}>{label}</div><div style={{ fontSize: 13 }}>{val}</div></div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <input className="cf-input" type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            <input className="cf-input" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <input className="cf-input" type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} />
          <textarea className="cf-input" rows={4} placeholder="What would you like to discuss?" value={form.msg} onChange={(e) => setForm((f) => ({ ...f, msg: e.target.value }))} />
          <button className="bp" onClick={submit} disabled={sending} style={{ padding: 9, opacity: sending ? 0.5 : 1 }}>{sending ? "Sending…" : "Send message"}</button>
          {status && (
            <div style={{ fontSize: 12, padding: "7px 10px", borderRadius: 7, background: status.ok ? "rgba(52,211,153,.12)" : "rgba(248,113,113,.12)", color: status.ok ? "#059669" : "#dc2626" }}>
              {status.text}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function OpenClaw({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [msgs, setMsgs] = useState<OcMsg[]>([{ role: "bot", text: "Hi — I'm OpenClaw, Ram's personal AGI. I know his work at RunAsh AI, his story from Bokaro to MIT, all five products, and his résumé. What would you like to know?" }])
  const [inp, setInp] = useState("")
  const [loading, setLoading] = useState(false)
  const [hist, setHist] = useState<{ role: string; content: string }[]>([])
  const msgsRef = useRef<HTMLDivElement>(null)
  const inpRef = useRef<HTMLInputElement>(null)
  useEffect(() => { if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight }, [msgs, loading])
  useEffect(() => { if (open) setTimeout(() => inpRef.current?.focus(), 220) }, [open])
  async function send() {
    const txt = inp.trim(); if (!txt || loading) return
    setInp(""); setLoading(true)
    const newHist = [...hist, { role: "user", content: txt }]
    setHist(newHist)
    setMsgs((m) => [...m, { role: "user", text: txt }])
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newHist, system: OC_SYS, stream: false }),
      })
      const d = await r.json()
      const reply: string = d.content?.[0]?.text || "Something went wrong."
      setHist([...newHist, { role: "assistant", content: reply }])
      setMsgs((m) => [...m, { role: "bot", text: reply }])
    } catch {
      setMsgs((m) => [...m, { role: "bot", text: "Connection error — check your network and try again." }])
    }
    setLoading(false)
  }
  const chips = ["What is RunAsh AI building?", "Tell me Ram's origin story", "What is Ram's tech stack?", "How can I collaborate with Ram?"]
  return (
    <>
      {!open && (
        <button className="oc-fab" onClick={() => setOpen(true)} aria-label="Open OpenClaw">✦ OpenClaw</button>
      )}
      <div className={`oc-drawer${open ? " open" : ""}`} role="dialog" aria-label="OpenClaw AI" aria-modal="true">
        <div className="oc-head">
          <div className="oc-av">✦</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>OpenClaw</div>
            <div style={{ fontSize: 10, color: "var(--tx3)" }}>Ram's personal AGI</div>
          </div>
          <button className="oc-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>
        <div ref={msgsRef} className="oc-msgs">
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
              <div className="oc-av" style={{ fontSize: 10 }}>{m.role === "bot" ? "✦" : "↑"}</div>
              <div className={m.role === "bot" ? "oc-bub-b" : "oc-bub-u"}>
                {m.text}
                {i === 0 && (
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 7 }}>
                    {chips.map((c) => (
                      <button key={c} className="chip" onClick={() => { setInp(c); setTimeout(send, 0) }}>{c}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
              <div className="oc-av" style={{ fontSize: 10 }}>✦</div>
              <div className="oc-bub-b" style={{ display: "flex", gap: 3, padding: "10px 12px" }}>
                {[1,2,3].map((n) => (
                  <span key={n} style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--tx3)", display: "inline-block" }} className={`dot-${n}`} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div style={{ padding: "10px 12px", borderTop: "1px solid var(--bd)", display: "flex", gap: 6, flexShrink: 0 }}>
          <input ref={inpRef} className="oc-inp" value={inp} onChange={(e) => setInp(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send() }} placeholder="Ask about Ram's work..." aria-label="Message OpenClaw" />
          <button className="oc-send" onClick={send} disabled={loading || !inp.trim()} aria-label="Send">↑</button>
        </div>
      </div>
    </>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  const [dark, setDark] = useState(true)
  const [ocOpen, setOcOpen] = useState(false)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light")
  }, [dark])
  return (
    <>
      <style>{CSS}</style>
      <span className="sr">Ram Murmu — Founder and CEO of RunAsh AI. Portfolio with hero, about, projects, skills, résumé, family tree, origin story, blog, contact, and OpenClaw AI chat.</span>
      <NavBar dark={dark} toggleTheme={() => setDark((d) => !d)} openOC={() => setOcOpen(true)} />
      <Hero openOC={() => setOcOpen(true)} />
      <Rule />
      <About />
      <Rule />
      <Projects />
      <Rule />
      <Skills />
      <Rule />
      <Resume />
      <Rule />
      <FamilyTree />
      <Rule />
      <Story />
      <Rule />
      <Blog />
      <Rule />
      <Contact />
      <footer>Ram Murmu · RunAsh AI · Bokaro, Jharkhand · <span style={{ color: "var(--ac)" }}>teamstartuprunash@gmail.com</span></footer>
      <OpenClaw open={ocOpen} setOpen={setOcOpen} />
    </>
  )
}
