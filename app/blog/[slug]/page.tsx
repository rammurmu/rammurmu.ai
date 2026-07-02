import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, Clock, ArrowLeft, Twitter, Linkedin, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { blogPosts } from "@/app/blog/page"

// Share URL builders
function twitterShareUrl(title: string, url: string) {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
}
function linkedinShareUrl(url: string) {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((post) => post.slug === params.slug)

  if (!post) notFound()

  // Posts without content should also 404 rather than render an empty article
  if (!("content" in post) || !post.content) notFound()

  const postUrl = `${process.env.NEXT_PUBLIC_APP_URL}/blog/${post.slug}`

  return (
    <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Ambient glow — consistent with other page headers */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4 max-w-4xl">
        <Button asChild variant="ghost" className="mb-6 group -ml-4">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Link>
        </Button>

        <div className="mb-8">
          <span className="mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Writing
          </span>

          <Badge className="mb-4 mt-3 bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500/20 border-none">
            {post.category}
          </Badge>

          <h1 className="text-4xl font-bold mb-4 leading-tight">{post.title}</h1>

          <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {post.date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </div>
          </div>
        </div>

        <div className="relative w-full h-[400px] mb-10 rounded-xl overflow-hidden border border-border/60 shadow-lg">
          <Image
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        {/*
          SECURITY NOTE: dangerouslySetInnerHTML is safe here only because content
          is sourced from a hardcoded local array. When content moves to a CMS or
          any external/user-supplied source, add DOMPurify sanitization here:
            import DOMPurify from "isomorphic-dompurify"
            const clean = DOMPurify.sanitize(post.content)
            <div dangerouslySetInnerHTML={{ __html: clean }} />
        */}
        <article
          className="prose prose-lg dark:prose-invert max-w-none mb-12
            prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:leading-relaxed prose-p:text-foreground/80
            prose-a:text-orange-500 prose-a:no-underline hover:prose-a:underline
            prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
            prose-pre:bg-muted prose-pre:border prose-pre:border-border/60
            prose-li:text-foreground/80 prose-li:leading-relaxed
            prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="border-t border-border/60 pt-8">
          <h3 className="text-lg font-semibold mb-4">Share this article</h3>
          <div className="flex gap-3">
            <Button
              asChild
              variant="outline"
              size="icon"
              className="rounded-full border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
            >
              <a
                href={twitterShareUrl(post.title, postUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Share on Twitter</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="icon"
              className="rounded-full border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
            >
              <a
                href={linkedinShareUrl(postUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">Share on LinkedIn</span>
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
              onClick={() => navigator.clipboard.writeText(postUrl)}
            >
              <Link2 className="h-5 w-5" />
              <span className="sr-only">Copy link</span>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
      }
