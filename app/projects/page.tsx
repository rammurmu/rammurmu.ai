"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import AdvancedFilter from "@/components/advanced-filter"
import ProjectCard3D from "@/components/project-card-3d"

const projects = [
  {
    id: 1,
    title: "RunAsh Sons of Industries",
    description: "A multi-generational family enterprise dedicated to industrial excellence.",
    longDescription:
      "RunAsh Sons of Industries is a registered MSME (Micro, Small, and Medium Enterprise) specializing in the manufacturing, processing, and preservation sectors, bridging traditional values with modern industrial standards.",
    image: "/projects/runash-industries.svg?height=400&width=600",
    tags: ["Manufacturing", "Food Processing", "Preservation", "Agri-Tech"],
    categories: ["MSME", "Industrial", "Manufacturing"],
    liveUrl: "https://runash.industries.runash.in",
    githubUrl: "https://github.com/rammurmu/runash-sons-of-industries",
    slug: "manufacturing",
    featured: true,
  },
  {
    id: 2,
    title: "RunAsh",
    description:
      "An agentic live-commerce platform championing eco-friendly products and sustainable living.",
    longDescription:
      "RunAsh Commerce leverages agentic workflows to redefine the shopping experience, offering a curated marketplace for sustainable goods through high-engagement live interactions.",
    image: "/projects/runash.svg?height=400&width=600",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    categories: ["E-commerce", "Agentic AI", "Full Stack"],
    liveUrl: "https://runash.in/commerce",
    githubUrl: "https://github.com/rammurmu/runash",
    slug: "runash-commerce",
    featured: true,
  },
  {
    id: 3,
    title: "RunAsh Live",
    description: "The AI-driven live streaming backbone for creators, sellers, and modern businesses.",
    longDescription:
      "RunAsh Live is an innovative streaming ecosystem designed specifically for 'Shop-tainment.' It integrates real-time inventory management with low-latency video to optimize the sell-and-buy experience.",
    image: "/placeholder.svg?height=400&width=600",
    tags: ["WebRTC", "postgreSQL", "socket.io", "Shadcn UI"],
    categories: ["Streaming", "SaaS", "Social Commerce"],
    liveUrl: "https://live.runash.in", // Updated for consistency
    githubUrl: "https://github.com/rammurmu/runash-live",
    slug: "runash-live",
    featured: true,
  },
  {
    id: 4,
    title: "RunAshChat",
    description: "Intelligent AI assistant for organic lifestyle, sustainable recipes, and retail automation.",
    longDescription:
      "RunAshChat is a specialized conversational AI that bridges the gap between consumers and sustainable living. It provides automated retail support and personalized advice on organic products and eco-friendly practices.",
    image: "/projects/runash-ai.svg?height=400&width=600",
    tags: ["Vercel AI SDK", "Express", "Socket.io", "PostgreSQL"],
    categories: ["AI/NLP", "Customer Success", "Automation"],
    liveUrl: "https://runash.in/chat",
    githubUrl: "https://github.com/rammurmu/runashchat",
    slug: "runash-chat",
    featured: false,
  },
  {
    id: 5,
    title: "RunAsh AI Labs",
    description:
      "Advancing the frontier of real-time video generation and live-streaming innovation.",
    longDescription:
      "RunAsh AI is an applied research lab dedicated to developing state-of-the-art transformer models and real-time video synthesis to power the next generation of digital interaction.",
    image: "/projects/runash-ai.svg?height=400&width=600",
    tags: ["PyTorch", "Transformers", "Computer Vision", "TensorFlow"],
    categories: ["Research", "Deep Learning", "Infrastructure"],
    liveUrl: "https://runash.in/ai",
    githubUrl: "https://github.com/rammurmu/runash-ai",
    slug: "runash-ai",
    featured: false,
  },
]

// Extract unique categories and technologies
const allCategories = Array.from(new Set(projects.flatMap((project) => project.categories)))
const allTechnologies = Array.from(new Set(projects.flatMap((project) => project.tags)))

export default function ProjectsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([])
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const [searchQuery, setSearchQuery] = useState("")
  const [mounted, setMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    // Simulate loading state
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let filtered = projects

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((project) =>
        project.categories.some((category) => selectedCategories.includes(category)),
      )
    }

    // Filter by technologies
    if (selectedTechnologies.length > 0) {
      filtered = filtered.filter((project) => project.tags.some((tag) => selectedTechnologies.includes(tag)))
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          project.categories.some((category) => category.toLowerCase().includes(query)),
      )
    }

    setFilteredProjects(filtered)
  }, [selectedCategories, selectedTechnologies, searchQuery])

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedTechnologies([])
    setSearchQuery("")
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-6 group">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Home
            </Link>
          </Button>
          <h1 className="text-4xl font-bold mb-4">Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-8">
            A collection of my work across various technologies and domains.
          </p>

          {/* Search input */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 pl-10 rounded-lg border border-muted bg-background/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Advanced filter component */}
          <AdvancedFilter
            categories={allCategories}
            technologies={allTechnologies}
            selectedCategories={selectedCategories}
            selectedTechnologies={selectedTechnologies}
            onCategoryChange={setSelectedCategories}
            onTechnologyChange={setSelectedTechnologies}
            onClearFilters={clearFilters}
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {isLoading ? (
              // Loading skeleton
              <>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="bg-background/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm border border-muted"
                  >
                    <div className="h-48 bg-muted animate-pulse"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-6 bg-muted animate-pulse rounded"></div>
                      <div className="h-20 bg-muted animate-pulse rounded"></div>
                      <div className="flex gap-2">
                        {[1, 2, 3].map((j) => (
                          <div key={j} className="h-6 w-16 bg-muted animate-pulse rounded-full"></div>
                        ))}
                      </div>
                      <div className="flex gap-3">
                        {[1, 2, 3].map((j) => (
                          <div key={j} className="h-9 w-24 bg-muted animate-pulse rounded"></div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  layout
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="h-full"
                >
                  <ProjectCard3D project={project} priority={index < 3} />
                </motion.div>
              ))
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">No projects match the selected filters.</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
