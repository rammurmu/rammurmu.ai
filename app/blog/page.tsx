"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, ArrowLeft, ArrowRight, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"

export const blogPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications with Next.js",
    excerpt:
      "Learn how to leverage Next.js features to build performant and scalable React applications that can handle growth.",
    date: "May 15, 2023",
    readTime: "8 min read",
    slug: "building-scalable-react-applications",
    image: "/blog/scalable-react.svg",
    category: "Web Development",
  },
  {
    id: 2,
    title: "The Future of Web Development: AI Integration",
    excerpt:
      "Explore how artificial intelligence is transforming web development and how developers can stay ahead of the curve.",
    date: "June 22, 2023",
    readTime: "6 min read",
    slug: "future-of-web-development-ai",
    image: "/blog/ai-integration.svg",
    category: "AI & Technology",
  },
  {
    id: 3,
    title: "Optimizing Database Performance in Modern Applications",
    excerpt:
      "Practical strategies for improving database performance and query optimization in high-traffic web applications.",
    date: "July 10, 2023",
    readTime: "10 min read",
    slug: "optimizing-database-performance",
    image: "/blog/database-performance.svg",
    category: "Database",
  },
  {
    id: 4,
    title: "Mastering TypeScript: Advanced Patterns and Best Practices",
    excerpt:
      "Dive deep into TypeScript's advanced features and learn patterns that will make your code more robust and maintainable.",
    date: "August 5, 2023",
    readTime: "12 min read",
    slug: "mastering-typescript-advanced-patterns",
    image: "/blog/mastering-typescript.svg",
    category: "TypeScript",
  },
  {
    id: 5,
    title: "Building Accessible Web Applications: A Comprehensive Guide",
    excerpt:
      "Learn how to create web applications that are accessible to all users, including those with disabilities.",
    date: "September 18, 2023",
    readTime: "9 min read",
    slug: "building-accessible-web-applications",
    image: "/blog/accessible-web-apps.svg",
    category: "Accessibility",
  },
  {
    id: 6,
    title: "Serverless Architecture: When and How to Use It",
    excerpt:
      "Explore the benefits and challenges of serverless architecture and learn when it's the right choice for your projects.",
    date: "October 30, 2023",
    readTime: "7 min read",
    slug: "serverless-architecture-guide",
    image: "/blog/serverless-architecture.svg",
    category: "Cloud Computing",
  },
]

const allCategories = Array.from(new Set(blogPosts.map((post) => post.category)))

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts

    if (selectedCategory) {
      filtered = filtered.filter((post) => post.category === selectedCategory)
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q),
      )
    }

    return filtered
  }, [selectedCategory, searchQuery])

  const hasActiveFilters = selectedCategory !== null || searchQuery.length > 0

  const clearFilters = () => {
    setSelectedCategory(null)
    setSearchQuery("")
  }

  return (
    <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-6 group -ml-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
          </Button>

          <span className="mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Writing
          </span>

          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-8">
            Thoughts, insights, and perspectives on web development, technology, and more.
          </p>

          {/* Search */}
          <div className="relative mb-6">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              id="blog-search"
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-3 h-auto rounded-lg border-border/60 bg-background/80 backdrop-blur-sm focus-visible:ring-orange-500/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-orange-500 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {allCategories.map((cat) => (
              <Badge
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? "bg-orange-500 hover:bg-orange-600 text-white border-orange-500"
                    : "border-orange-500/30 hover:bg-orange-500/10 hover:border-orange-500/50"
                }`}
                onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              >
                {cat}
              </Badge>
            ))}
            {hasActiveFilters && (
              <Badge variant="secondary" className="cursor-pointer" onClick={clearFilters}>
                Clear filters
              </Badge>
            )}
          </div>

          {/* Result count — visible when filtering, announced for screen readers always */}
          <p role="status" aria-live="polite" className={hasActiveFilters ? "text-sm text-muted-foreground" : "sr-only"}>
            Showing {filteredPosts.length} of {blogPosts.length} articles
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.07 }}
                  layout
                  className="h-full"
                >
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <div className="bg-background/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm border border-border/60 hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(249,115,22,0.2)] h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden bg-muted">
                        <div className="absolute top-0 right-0 z-10 m-2">
                          <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-none text-xs">
                            {post.category}
                          </Badge>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-[5] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Image
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {post.date}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            {post.readTime}
                          </div>
                        </div>
                        <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground mb-4 flex-grow line-clamp-3">{post.excerpt}</p>
                        <div className="flex items-center text-orange-500 font-medium mt-auto">
                          Read Article
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-12"
              >
                <p className="text-lg text-muted-foreground mb-4">No articles match your search.</p>
                <Button onClick={clearFilters} className="bg-orange-500 hover:bg-orange-600 text-white">
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
      }
