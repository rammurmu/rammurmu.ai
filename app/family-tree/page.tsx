"use client"

import { useState, useRef, useCallback } from "react"
import Link from "next/link"
import { ArrowLeft, X, MapPin, Calendar, Heart, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

// ─── Data ─────────────────────────────────────────────────────────────────────
type Person = {
  id: string
  name: string
  relation: string
  side?: "paternal" | "maternal"
  location?: string
  birthYear?: string
  note?: string
  avatar: string
}

const FAMILY: Person[] = [
  // Generation 0 — Ram
  {
    id: "ram",
    name: "Ram Murmu",
    relation: "You",
    location: "Bokaro, Jharkhand → Cambridge, MA",
    birthYear: "TODO: Birth year",
    note: "Founder & CEO, RunAsh AI. MIT B.S. Computer Science. Y Combinator.",
    avatar: "R",
  },
  // Generation 1 — Parents
  {
    id: "father",
    name: "TODO: Father's Name",
    relation: "Father",
    side: "paternal",
    location: "Bokaro, Jharkhand",
    birthYear: "TODO: Birth year",
    note: "TODO: Add a note about your father.",
    avatar: "F",
  },
  {
    id: "mother",
    name: "TODO: Mother's Name",
    relation: "Mother",
    side: "maternal",
    location: "Bokaro, Jharkhand",
    birthYear: "TODO: Birth year",
    note: "TODO: Add a note about your mother.",
    avatar: "M",
  },
  // Generation 2 — Paternal grandparents
  {
    id: "pat-grandfather",
    name: "TODO: Paternal Grandfather",
    relation: "Paternal Grandfather",
    side: "paternal",
    location: "Jharkhand",
    birthYear: "TODO: Birth year",
    note: "TODO: Add a note.",
    avatar: "G",
  },
  {
    id: "pat-grandmother",
    name: "TODO: Paternal Grandmother",
    relation: "Paternal Grandmother",
    side: "paternal",
    location: "Jharkhand",
    birthYear: "TODO: Birth year",
    note: "TODO: Add a note.",
    avatar: "G",
  },
  // Generation 2 — Maternal grandparents
  {
    id: "mat-grandfather",
    name: "TODO: Maternal Grandfather",
    relation: "Maternal Grandfather",
    side: "maternal",
    location: "Jharkhand",
    birthYear: "TODO: Birth year",
    note: "TODO: Add a note.",
    avatar: "G",
  },
  {
    id: "mat-grandmother",
    name: "TODO: Maternal Grandmother",
    relation: "Maternal Grandmother",
    side: "maternal",
    location: "Jharkhand",
    birthYear: "TODO: Birth year",
    note: "TODO: Add a note.",
    avatar: "G",
  },
]

const byId = Object.fromEntries(FAMILY.map((p) => [p.id, p]))

// ─── Node accent colors ────────────────────────────────────────────────────────
const NODE_ACCENT: Record<string, string> = {
  ram:             "#f97316",
  father:          "#38bdf8",
  mother:          "#a78bfa",
  "pat-grandfather": "#34d399",
  "pat-grandmother": "#34d399",
  "mat-grandfather": "#fbbf24",
  "mat-grandmother": "#fbbf24",
}

// ─── Node component ────────────────────────────────────────────────────────────
function TreeNode({
  id,
  selected,
  onSelect,
}: {
  id: string
  selected: boolean
  onSelect: (id: string) => void
}) {
  const person = byId[id]
  const accent = NODE_ACCENT[id] ?? "#f97316"
  const isRam = id === "ram"

  return (
    <motion.button
      onClick={() => onSelect(id)}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.97 }}
      animate={{
        boxShadow: selected
          ? `0 0 0 2px ${accent}, 0 8px 32px ${accent}40`
          : `0 0 0 1px ${accent}30, 0 4px 16px rgba(0,0,0,0.3)`,
      }}
      transition={{ duration: 0.2 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        padding: "14px 18px",
        borderRadius: 16,
        background: selected
          ? `${accent}18`
          : isRam
          ? "rgba(249,115,22,0.08)"
          : "rgba(232,224,212,0.04)",
        border: "none",
        cursor: "pointer",
        width: 120,
        fontFamily: "inherit",
        position: "relative",
      }}
    >
      {/* Avatar */}
      <div style={{
        width: isRam ? 56 : 44,
        height: isRam ? 56 : 44,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${accent}cc, ${accent}66)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: isRam ? 22 : 16,
        fontWeight: 700,
        color: "#fff",
        fontFamily: "'Syne', sans-serif",
        flexShrink: 0,
      }}>
        {person.avatar}
      </div>

      {/* Name */}
      <div style={{ textAlign: "center" }}>
        <p style={{
          fontSize: isRam ? 13 : 11,
          fontWeight: 600,
          color: "#e8e0d4",
          lineHeight: 1.3,
          fontFamily: "'DM Sans', sans-serif",
          marginBottom: 2,
          wordBreak: "break-word",
          hyphens: "auto",
        }}>
          {person.name.startsWith("TODO") ? person.relation : person.name}
        </p>
        <p style={{
          fontSize: 10,
          color: accent,
          fontWeight: 500,
          fontFamily: "'DM Sans', sans-serif",
          opacity: 0.85,
        }}>
          {person.relation}
        </p>
      </div>
    </motion.button>
  )
}

// ─── Curved connector SVG ─────────────────────────────────────────────────────
function Connector({ color = "#f97316" }: { color?: string }) {
  return (
    <svg width="2" height="48" viewBox="0 0 2 48" style={{ display: "block", margin: "0 auto" }}>
      <motion.line
        x1="1" y1="0" x2="1" y2="48"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="4 3"
        opacity={0.35}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </svg>
  )
}

function HorizConnector({ color = "#f97316", width = 120 }: { color?: string; width?: number }) {
  return (
    <svg width={width} height="2" viewBox={`0 0 ${width} 2`} style={{ display: "block" }}>
      <line x1="0" y1="1" x2={width} y2="1" stroke={color} strokeWidth="1.5" strokeDasharray="4 3" opacity={0.35} />
    </svg>
  )
}

// ─── Detail panel ──────────────────────────────────────────────────────────────
function DetailPanel({ id, onClose }: { id: string; onClose: () => void }) {
  const person = byId[id]
  const accent = NODE_ACCENT[id] ?? "#f97316"
  if (!person) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 32 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: "50%",
        right: 24,
        transform: "translateY(-50%)",
        width: 280,
        background: "#141210",
        border: `1px solid ${accent}30`,
        borderRadius: 16,
        padding: 24,
        zIndex: 60,
        boxShadow: `0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px ${accent}20`,
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "rgba(232,224,212,0.4)",
          padding: 4,
          display: "flex",
        }}
        aria-label="Close"
      >
        <X style={{ width: 16, height: 16 }} />
      </button>

      {/* Avatar */}
      <div style={{
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${accent}cc, ${accent}55)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 22,
        fontWeight: 700,
        color: "#fff",
        fontFamily: "'Syne', sans-serif",
        marginBottom: 16,
      }}>
        {person.avatar}
      </div>

      <p style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: 16,
        color: "#e8e0d4",
        marginBottom: 4,
        lineHeight: 1.3,
      }}>
        {person.name.startsWith("TODO") ? `[${person.relation}]` : person.name}
      </p>
      <p style={{
        fontSize: 11,
        fontWeight: 600,
        color: accent,
        fontFamily: "'DM Sans', sans-serif",
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        marginBottom: 20,
      }}>
        {person.relation}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {person.location && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <MapPin style={{ width: 14, height: 14, color: accent, flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: "rgba(232,224,212,0.65)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>
              {person.location}
            </p>
          </div>
        )}
        {person.birthYear && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <Calendar style={{ width: 14, height: 14, color: accent, flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: "rgba(232,224,212,0.65)", fontFamily: "'DM Sans', sans-serif" }}>
              {person.birthYear}
            </p>
          </div>
        )}
        {person.note && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            <Heart style={{ width: 14, height: 14, color: accent, flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: "rgba(232,224,212,0.65)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>
              {person.note}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────────
export default function FamilyTreePage() {
  const [selected, setSelected] = useState<string | null>("ram")
  const [grandparentsVisible, setGrandparentsVisible] = useState(false)

  const handleSelect = useCallback((id: string) => {
    setSelected((prev) => (prev === id ? null : id))
  }, [])

  const LINE_PATERNAL = "#38bdf8"
  const LINE_MATERNAL = "#a78bfa"

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .ft-root {
          min-height: 100vh;
          background: #0a0907;
          color: #e8e0d4;
          font-family: 'DM Sans', sans-serif;
        }

        .ft-root ::selection {
          background: rgba(249,115,22,0.25);
          color: #fff;
        }

        @media (max-width: 640px) {
          .ft-detail-panel { right: 12px !important; width: calc(100vw - 24px) !important; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ft-root * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="ft-root">
        {/* Back nav */}
        <div style={{ position: "fixed", top: 24, left: 24, zIndex: 50 }}>
          <Button asChild variant="ghost" size="sm" style={{ color: "rgba(232,224,212,0.5)", fontSize: 12 }}>
            <Link href="/">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Portfolio
            </Link>
          </Button>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", padding: "120px 24px 60px" }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#f97316",
              marginBottom: 16,
            }}
          >
            The Murmu Family
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: "#e8e0d4",
              marginBottom: 16,
            }}
          >
            Family Tree
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{
              fontSize: 15,
              color: "rgba(232,224,212,0.5)",
              maxWidth: 400,
              margin: "0 auto 32px",
              lineHeight: 1.7,
            }}
          >
            Three generations rooted in Bokaro, Jharkhand.
            Click any node to learn more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, flexWrap: "wrap" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: LINE_PATERNAL }} />
              <span style={{ fontSize: 11, color: "rgba(232,224,212,0.4)", letterSpacing: "0.08em" }}>PATERNAL</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: LINE_MATERNAL }} />
              <span style={{ fontSize: 11, color: "rgba(232,224,212,0.4)", letterSpacing: "0.08em" }}>MATERNAL</span>
            </div>
          </motion.div>
        </div>

        {/* Tree canvas */}
        <div style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "0 24px 120px",
          overflowX: "auto",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >

            {/* ── Generation 2: Grandparents ── */}
            <AnimatePresence>
              {grandparentsVisible && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 0,
                    alignItems: "flex-end",
                    marginBottom: 0,
                  }}>
                    {/* Paternal side */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                      <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
                        <TreeNode id="pat-grandfather" selected={selected === "pat-grandfather"} onSelect={handleSelect} />
                        <TreeNode id="pat-grandmother" selected={selected === "pat-grandmother"} onSelect={handleSelect} />
                      </div>
                      {/* Down connector to father */}
                      <Connector color={LINE_PATERNAL} />
                    </div>

                    {/* Spacer */}
                    <div style={{ width: 40 }} />

                    {/* Maternal side */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                      <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
                        <TreeNode id="mat-grandfather" selected={selected === "mat-grandfather"} onSelect={handleSelect} />
                        <TreeNode id="mat-grandmother" selected={selected === "mat-grandmother"} onSelect={handleSelect} />
                      </div>
                      {/* Down connector to mother */}
                      <Connector color={LINE_MATERNAL} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expand grandparents button */}
            {!grandparentsVisible && (
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  onClick={() => setGrandparentsVisible(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 20px",
                    borderRadius: 24,
                    border: "1px dashed rgba(249,115,22,0.35)",
                    background: "rgba(249,115,22,0.04)",
                    color: "rgba(249,115,22,0.7)",
                    fontSize: 12,
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    cursor: "pointer",
                    letterSpacing: "0.06em",
                  }}
                >
                  <Users style={{ width: 14, height: 14 }} />
                  Show grandparents
                </motion.button>
              </div>
            )}

            {/* ── Generation 1: Parents ── */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 0 }}>
              {/* Father side */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <TreeNode id="father" selected={selected === "father"} onSelect={handleSelect} />
                <Connector color={LINE_PATERNAL} />
              </div>

              {/* Horizontal connector between parents */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 48,
                gap: 0,
              }}>
                <HorizConnector color="rgba(232,224,212,0.15)" width={40} />
                <div style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "rgba(232,224,212,0.15)",
                  flexShrink: 0,
                }} />
                <HorizConnector color="rgba(232,224,212,0.15)" width={40} />
              </div>

              {/* Mother side */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <TreeNode id="mother" selected={selected === "mother"} onSelect={handleSelect} />
                <Connector color={LINE_MATERNAL} />
              </div>
            </div>

            {/* ── Generation 0: Ram ── */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <TreeNode id="ram" selected={selected === "ram"} onSelect={handleSelect} />
            </div>
          </motion.div>
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selected && (
            <DetailPanel
              key={selected}
              id={selected}
              onClose={() => setSelected(null)}
            />
          )}
        </AnimatePresence>

        {/* Hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            textAlign: "center",
            fontSize: 11,
            color: "rgba(232,224,212,0.22)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            paddingBottom: 40,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Click any node to view details
        </motion.p>
      </div>
    </>
  )
}


