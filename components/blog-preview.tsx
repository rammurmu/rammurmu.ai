"use client"

import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionTitle, FadeIn } from "./motion-wrapper"
import BlogCard from "./blog-card"

const blogPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications with Next.js",
    excerpt:
      "Learn how to leverage Next.js features to build performant and scalable React applications that can handle growth.",
    date: "May 15, 2023",
    readTime: "8 min read",
    slug: "building-scalable-react-applications",
    image: "/placeholder.svg?height=300&width=600",
  },
  {
    id: 2,
    title: "The Future of Web Development: AI Integration",
    excerpt:
      "Explore how artificial intelligence is transforming web development and how developers can stay ahead of the curve.",
    date: "June 22, 2023",
    readTime: "6 min read",
    slug: "future-of-web-development-ai",
    image: "/placeholder.svg?height=300&width=600",
  },
  {
    id: 3,
    title: "Optimizing Database Performance in Modern Applications",
    excerpt:
      "Practical strategies for improving database performance and query optimization in high-traffic web applications.",
    date: "July 10, 2023",
    readTime: "10 min read",
    slug: "optimizing-database-performance",
    image: "/placeholder.svg?height=300&width=600",
  },
]

export default function BlogPreview() {
  return (
    <section id="blog" className="relative py-24 overflow-hidden">
      {/* Ambient brand glow — quiet, not loud */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Writing
          </span>
        </FadeIn>

        <SectionTitle>From My Blog</SectionTitle>

        <FadeIn delay={2}>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-14 leading-relaxed">
            Notes on web development, technology trends, and the practices I actually use day to day.
          </p>
        </FadeIn>

        {blogPosts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <FadeIn key={post.id} delay={index * 1.5}>
                <article className="group relative h-full rounded-2xl border border-border/60 bg-background/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_20px_40px_-20px_rgba(249,115,22,0.25)]">
                  <BlogCard post={post} index={index} />
                  <div className="flex items-center gap-1.5 px-6 pb-5 -mt-2 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
            New articles are on the way — check back soon.
          </div>
        )}

        <FadeIn delay={4}>
          <div className="mt-16 flex justify-center">
            <Button asChild size="lg" className="group gap-2">
              <Link href="/blog">
                View All Articles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
