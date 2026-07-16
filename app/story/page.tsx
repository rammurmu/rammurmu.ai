"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"

// ─── Chapter data ─────────────────────────────────────────────────────────────
const chapters = [
  {
    id: "roots",
    label: "Roots",
    heading: "A village in Jharkhand",
    pullQuote: "Most problems don't come with instructions — you solve them with whatever is in front of you.",
    body: [
      "Long before there was a startup, a degree, or a single line of code, there was a small village in Bokaro, Jharkhand — red earth roads, the rhythms of a community that measured time by seasons and harvests rather than sprints and deadlines. It was here that the story begins, in a place far removed from server racks and pitch decks, where the biggest questions weren't about scaling systems but about how far a person from a place like this could actually go.",
      "Village life teaches things that no classroom can. Patience. Resourcefulness. The understanding that most problems don't come with instructions — you solve them with whatever is in front of you. These aren't the lessons you'll find listed on a resume, but they quietly shape how a person approaches every hard problem that comes later, including the technical ones.",
    ],
  },
  {
    id: "spark",
    label: "The Spark",
    heading: "Curiosity finds its target",
    pullQuote: "Where others saw a fixed set of paths, there was a decision to look for a door that statistically shouldn't have existed.",
    body: [
      "Somewhere in that upbringing, curiosity found its target. It might have started small — a fascination with how things worked, a stubborn refusal to accept "that's just how it is" as a final answer. In a place where access to computers, structured technical education, or even reliable information about opportunities abroad wasn't a given, curiosity had to do a lot of the work that resources usually do elsewhere.",
      "That spark needed fuel, and fuel meant relentless self-education, a willingness to bet on an ambition that most of the immediate world had no framework for. Where others saw a fixed set of paths, there was a decision to look for a door that statistically shouldn't have existed for someone starting from that specific starting line — and to walk toward it anyway.",
    ],
  },
  {
    id: "climb",
    label: "The Climb",
    heading: "Letter by letter, exam by exam",
    pullQuote: "The climb was less about talent alone and more about persistence against a system that wasn't built with this path in mind.",
    body: [
      "Getting from a village in Bokaro to a place like MIT is not a single leap — it's thousands of small, deliberate ones. Standardized tests with no local precedent for success. Applications that assumed a kind of access and preparation many aspiring applicants from small-town India simply don't have by default. Financial realities that make "just apply" a much heavier sentence than it sounds.",
      "The climb was less about talent alone and more about persistence against a system that wasn't built with this path in mind — and doing the work anyway, letter by letter, exam by exam, until an acceptance letter turned "impossible" into "already done."",
    ],
  },
  {
    id: "mit",
    label: "MIT Years",
    heading: "Raw curiosity becomes craft",
    pullQuote: "A fearlessness about tackling ambiguous, unsolved problems — the same fearlessness that would later be needed to start a company from nothing.",
    body: [
      "Arriving at MIT was its own kind of culture shock — trading the familiar textures of home for a campus dense with some of the most driven, most resourced, most differently-prepared people in the world. Studying Computer Science here meant more than coursework: it meant being immersed in a culture obsessed with building, breaking, and rebuilding things fast.",
      "It's in these years that raw curiosity turned into craft. Late nights debugging problem sets, collaborating with classmates from radically different backgrounds, absorbing not just algorithms and systems design but also a certain fearlessness about tackling ambiguous, unsolved problems — the same fearlessness that would later be needed to start a company from nothing.",
    ],
  },
  {
    id: "founding",
    label: "The Founding",
    heading: "RunAsh AI",
    pullQuote: "The same relentlessness that got a kid from a Bokaro village to MIT is now the engine behind a company being built in Silicon Valley's own backyard.",
    body: [
      "Every founder has an origin moment for their company, and this one grew out of a simple observation: agentic AI and payments — systems that don't just respond but act on someone's behalf — were about to change how people interact with technology and commerce. Not as an abstract thesis, but as something worth building toward with real, practical implementation.",
      "That conviction became RunAsh AI — and the idea was strong enough, and the execution sharp enough, to earn a spot backed by Y Combinator, one of the most selective and competitive accelerators in the world. It's a full-circle kind of validation: the same relentlessness that got a kid from a Bokaro village to MIT is now the engine behind a company being built in Silicon Valley's own backyard.",
    ],
  },
  {
    id: "present",
    label: "Present & Beyond",
    heading: "Building the next chapter",
    pullQuote: "Don't just theorize about the future, build it.",
    body: [
      "Today, the work is about building at the intersection of agentic AI and payments — practical, implementation-focused, grounded in the same instinct that has defined this whole journey: don't just theorize about the future, build it.",
      "The distance between a village in Bokaro and a YC-backed startup isn't just geographic — it's a testament to what's possible when curiosity refuses to accept the limits it's handed. And this chapter, the one being written right now, is far from the last one.",
    ],
  },
]

// ─── Chapter dot (timeline marker) ────────────────────────────────────────────
function ChapterDot({ active, index }: { active: boolean; index: number }) {
  return (
    <motion.div
      animate={{
        scale: active ? 1.25 : 1,
        background: active
          ? "linear-gradient(135deg,#f97316,#f59e0b)"
          : "rgba(232,224,212,0.15)",
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        border: active ? "none" : "1px solid rgba(232,224,212,0.25)",
        flexShrink: 0,
        cursor: "pointer",
      }}
    />
  )
}

// ─── Individual chapter section ────────────────────────────────────────────────
function ChapterSection({
  chapter,
  index,
  onVisible,
}: {
  chapter: typeof chapters[0]
  index: number
  onVisible: (id: string) => void
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onVisible(chapter.id)
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [chapter.id, onVisible])

  return (
    <motion.section
      ref={ref}
      id={`chapter-${chapter.id}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ padding: "80px 0", borderBottom: "1px solid rgba(232,224,212,0.07)" }}
    >
      {/* Chapter eyebrow */}
      <p style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#f97316",
        marginBottom: 20,
        opacity: 0.9,
      }}>
        {String(index + 1).padStart(2, "0")} · {chapter.label}
      </p>

      {/* Chapter heading */}
      <h2 style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: "clamp(2rem, 5vw, 3.25rem)",
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: "-0.02em",
        color: "#e8e0d4",
        marginBottom: 40,
        maxWidth: 680,
      }}>
        {chapter.heading}
      </h2>

      {/* Body paragraphs */}
      {chapter.body.map((para, pi) => (
        <p key={pi} style={{
          fontSize: "clamp(1rem, 2vw, 1.125rem)",
          lineHeight: 1.82,
          color: "rgba(232,224,212,0.72)",
          maxWidth: 640,
          marginBottom: pi < chapter.body.length - 1 ? 24 : 0,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
        }}>
          {para}
        </p>
      ))}

      {/* Pull quote */}
      <motion.blockquote
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        style={{
          margin: "52px 0 0",
          paddingLeft: 28,
          borderLeft: "3px solid #f97316",
          maxWidth: 560,
        }}
      >
        <p style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(1.05rem, 2.2vw, 1.25rem)",
          fontWeight: 700,
          lineHeight: 1.5,
          color: "#e8e0d4",
          fontStyle: "italic",
          letterSpacing: "-0.01em",
        }}>
          &ldquo;{chapter.pullQuote}&rdquo;
        </p>
      </motion.blockquote>
    </motion.section>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────────
export default function StoryPage() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const scrollToChapter = (id: string) => {
    document.getElementById(`chapter-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400&display=swap');

        .story-root {
          min-height: 100vh;
          background: #0a0907;
          color: #e8e0d4;
        }

        /* Sidebar timeline — hidden on mobile */
        @media (max-width: 767px) {
          .story-sidebar { display: none !important; }
          .story-content { margin-left: 0 !important; padding: 0 20px !important; }
          .story-hero    { padding-left: 20px !important; padding-right: 20px !important; }
        }

        /* Prose selection color */
        .story-root ::selection {
          background: rgba(249,115,22,0.28);
          color: #fff;
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .story-root * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="story-root">

        {/* Back nav */}
        <div style={{ position: "fixed", top: 24, left: 24, zIndex: 50 }}>
          <Button asChild variant="ghost" size="sm" style={{ color: "rgba(232,224,212,0.5)", fontSize: 12 }}>
            <Link href="/">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Portfolio
            </Link>
          </Button>
        </div>

        {/* ── Hero ─────────────────────────────────────────────── */}
        <div className="story-hero" style={{ maxWidth: 800, margin: "0 auto", padding: "160px 40px 100px" }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#f97316",
              marginBottom: 24,
            }}
          >
            The story of Ram Murmu
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#e8e0d4",
              marginBottom: 32,
            }}
          >
            From Bokaro<br />
            <span style={{
              background: "linear-gradient(135deg,#f97316,#f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              to Boston
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              lineHeight: 1.75,
              color: "rgba(232,224,212,0.6)",
              maxWidth: 520,
              marginBottom: 48,
            }}
          >
            A founder's origin story — from a village in Jharkhand to MIT, Y Combinator,
            and building AI that generates live demonstration videos from text.
          </motion.p>

          {/* Chapter nav pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
          >
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => scrollToChapter(ch.id)}
                style={{
                  padding: "5px 14px",
                  borderRadius: 20,
                  border: "1px solid rgba(249,115,22,0.25)",
                  background: "rgba(249,115,22,0.05)",
                  color: "rgba(249,115,22,0.8)",
                  fontSize: 11,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  transition: "all 140ms",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(249,115,22,0.12)"
                  ;(e.currentTarget as HTMLButtonElement).style.color = "#f97316"
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(249,115,22,0.05)"
                  ;(e.currentTarget as HTMLButtonElement).style.color = "rgba(249,115,22,0.8)"
                }}
              >
                {ch.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* ── Body: sidebar + content ───────────────────────────── */}
        <div ref={containerRef} style={{ maxWidth: 800, margin: "0 auto", padding: "0 40px", position: "relative", display: "flex", gap: 64 }}>

          {/* Sidebar timeline — signature element */}
          <aside className="story-sidebar" style={{
            width: 40,
            flexShrink: 0,
            position: "sticky",
            top: "50vh",
            alignSelf: "flex-start",
            height: 0,
            overflow: "visible",
            transform: "translateY(-50%)",
          }}>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              {/* Track line */}
              <div style={{
                position: "absolute",
                left: "50%",
                top: 10,
                bottom: 10,
                width: 1,
                background: "rgba(232,224,212,0.1)",
                transform: "translateX(-50%)",
                zIndex: 0,
              }}/>
              {/* Filled line (scroll-driven) */}
              <motion.div style={{
                position: "absolute",
                left: "50%",
                top: 10,
                width: 1,
                height: lineHeight,
                background: "linear-gradient(180deg,#f97316,#f59e0b)",
                transform: "translateX(-50%)",
                zIndex: 1,
                boxShadow: "0 0 6px rgba(249,115,22,0.5)",
              }}/>
              {chapters.map((ch, i) => (
                <div key={ch.id} style={{ position: "relative", zIndex: 2 }} title={ch.label}>
                  <button
                    onClick={() => scrollToChapter(ch.id)}
                    style={{ background: "none", border: "none", padding: 4, cursor: "pointer", display: "flex" }}
                    aria-label={`Jump to ${ch.label}`}
                  >
                    <ChapterDot active={activeChapter === ch.id} index={i} />
                  </button>
                </div>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="story-content" style={{ flex: 1, minWidth: 0 }}>
            {chapters.map((chapter, i) => (
              <ChapterSection
                key={chapter.id}
                chapter={chapter}
                index={i}
                onVisible={setActiveChapter}
              />
            ))}

            {/* Footer coda */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ padding: "80px 0 120px", textAlign: "center" }}
            >
              <p style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "rgba(232,224,212,0.3)",
                marginBottom: 32,
              }}>
                This story is still being written
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <Button
                  asChild
                  style={{
                    background: "linear-gradient(135deg,#f97316,#f59e0b)",
                    border: "none",
                    color: "#fff",
                    borderRadius: 8,
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  <Link href="/#contact">
                    Get in touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  style={{
                    border: "1px solid rgba(249,115,22,0.3)",
                    color: "rgba(249,115,22,0.85)",
                    borderRadius: 8,
                    background: "transparent",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <Link href="/projects">View Projects</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}
