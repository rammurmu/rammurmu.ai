"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FadeIn, SectionTitle } from "./motion-wrapper"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import ProjectCard3D from "./project-card-3d"

const projects = [
  {
    id: 1,
    title: "Runash Son's of Industries",
    description: "A family-run micro, small, and medium enterprise.",
    image: "/projects/runash-industries.svg",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
    liveUrl: "https://runashindustries.in",
    githubUrl: "https://github.com/rammurmu/runashindustries",
    slug: "runash-sons-of-industries",
  },
  {
    id: 2,
    title: "RunAsh",
    description: "An agentic live-commerce platform championing eco-friendly products and sustainable living.",
    image: "/projects/runash.svg",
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
    image: "/projects/runash-ai.svg",
    tags: ["React", "Next.js", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://ai.runash.in",
    githubUrl: "https://github.com/rammurmu/runash-ai",
    slug: "runash-ai",
  },
]

// Extract all unique tags
const allTags = Array.from(new Set(projects.flatMap((project) => project.tags)))

export default function Projects() {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [filteredProjects, setFilteredProjects] = useState(projects)

  useEffect(() => {
    if (selectedTags.length === 0) {
      // No filter applied — show every project
      setFilteredProjects(projects)
    } else {
      // Filter projects that have at least one of the selected tags
      setFilteredProjects(projects.filter((project) => project.tags.some((tag) => selectedTags.includes(tag))))
    }
  }, [selectedTags])

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Portfolio
          </span>
        </FadeIn>

        <SectionTitle>My Projects</SectionTitle>

        <FadeIn delay={2}>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-8">
            Here are some of my recent projects. Each one was built to solve a specific problem and
            showcase different skills and technologies.
          </p>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "outline"}
              className={`cursor-pointer transition-colors ${
                selectedTags.includes(tag)
                  ? "bg-orange-500 hover:bg-orange-600 text-white border-orange-500"
                  : "border-orange-500/30 hover:bg-orange-500/10 hover:border-orange-500/50"
              }`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </Badge>
          ))}
          {selectedTags.length > 0 && (
            <Badge
              variant="secondary"
              className="cursor-pointer"
              onClick={() => setSelectedTags([])}
            >
              Clear filters
            </Badge>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  layout
                  className="h-full"
                >
                  <ProjectCard3D project={project} priority={index < 3} />
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-12"
              >
                <p className="text-lg text-muted-foreground mb-4">No projects match the selected filters.</p>
                <Button onClick={() => setSelectedTags([])} className="bg-orange-500 hover:bg-orange-600 text-white">
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  )
      }
