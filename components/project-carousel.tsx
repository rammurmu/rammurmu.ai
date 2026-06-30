"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/context/language-context"
import { Badge } from "@/components/ui/badge"
import { SectionTitle, FadeIn } from "./motion-wrapper"

const projects = [
  {
    id: 1,
    title: "Runash Son's of Industries",
    description: "A family-run micro, small, and medium enterprise.",
    image: "/projects/runash-industries.svg?height=600&width=1200",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
    liveUrl: "https://runashindustries.in",
    githubUrl: "https://github.com/rammurmu/runashindustries",
    slug: "runash-sons-of-industries",
  },
  {
    id: 2,
    title: "RunAsh",
    description: "A live commerce platform.",
    image: "/projects/runash.svg?height=600&width=1200",
    tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://runash.in",
    githubUrl: "https://github.com/rammurmu/runash",
    slug: "runash",
  },
  {
    id: 3,
    title: "RunAsh AI",
    description:
      "RunAsh AI is an applied research lab dedicated to securing the benefits of artificial intelligence — and mitigating its risks — for all of humanity.",
    image: "/projects/runash-ai.svg?height=600&width=1200",
    tags: ["React", "Next.js", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://ai.runash.in",
    githubUrl: "https://github.com/rammurmu/runash-ai",
    slug: "runash-ai",
  },
]

export default function ProjectCarousel() {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const [dragging, setDragging] = useState(false)
  const dragStartRef = useRef(0)
  const dragEndRef = useRef(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % projects.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length)
  }, [])

  // Keyboard navigation: left/right arrows when the carousel region is focused
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      prev()
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      next()
    }
  }

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setDragging(true)
    const x = "touches" in e ? e.touches[0].clientX : e.clientX
    dragStartRef.current = x
    dragEndRef.current = x
  }

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragging) return
    dragEndRef.current = "touches" in e ? e.touches[0].clientX : e.clientX
  }

  const handleDragEnd = () => {
    if (!dragging) return
    setDragging(false)
    const threshold = 100
    const dragDistance = dragEndRef.current - dragStartRef.current

    if (dragDistance > threshold) {
      prev()
    } else if (dragDistance < -threshold) {
      next()
    }
  }

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  const activeProject = projects[current]

  return (
    <section className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Projects
          </span>
        </FadeIn>
        <SectionTitle>Featured Work</SectionTitle>

        <div className="relative overflow-hidden py-8">
          {/* Live region announces slide changes for screen readers */}
          <div className="sr-only" role="status" aria-live="polite">
            Showing project {current + 1} of {projects.length}: {activeProject.title}
          </div>

          <div
            ref={carouselRef}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured projects"
            onKeyDown={handleKeyDown}
            className="relative h-[600px] w-full overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="grid md:grid-cols-2 gap-8 w-full max-w-6xl mx-auto px-4">
                  <div className="relative h-[300px] md:h-[400px] w-full rounded-xl overflow-hidden border border-border/60 shadow-lg">
                    <Image
                      src={activeProject.image || "/placeholder.svg"}
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      priority={current === 0}
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-4">{activeProject.title}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{activeProject.description}</p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {activeProject.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white">
                        <Link href={`/projects/${activeProject.slug}`}>View Details</Link>
                      </Button>
                      <Button asChild variant="outline">
                        <a href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                      </Button>
                      <Button asChild variant="ghost">
                        <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" /> Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute top-1/2 left-4 -translate-y-1/2 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full bg-background/80 backdrop-blur-sm border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Previous project</span>
            </Button>
          </div>
          <div className="absolute top-1/2 right-4 -translate-y-1/2 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full bg-background/80 backdrop-blur-sm border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
              <span className="sr-only">Next project</span>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex gap-2">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1)
                    setCurrent(index)
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    index === current ? "w-6 bg-orange-500" : "w-2.5 bg-orange-500/20 hover:bg-orange-500/40"
                  }`}
                  aria-label={`Go to ${project.title}`}
                  aria-current={index === current ? "true" : undefined}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground tabular-nums">
              {current + 1} / {projects.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
