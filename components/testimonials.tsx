"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote, Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionTitle, FadeIn } from "./motion-wrapper"
import { motion, AnimatePresence } from "framer-motion"
import TestimonialForm from "./testimonial-form"
import { useLanguage } from "@/context/language-context"

const testimonials = [
  {
    id: 1,
    content:
      "Ram is an exceptional developer who delivered our project ahead of schedule. His attention to detail and problem-solving skills are impressive. I highly recommend him for any web development project.",
    name: "Sarah Johnson",
    position: "CTO, TechInnovate",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    content:
      "Working with Ram was a fantastic experience. He understood our requirements perfectly and created a solution that exceeded our expectations. His technical expertise and communication skills made the project run smoothly.",
    name: "Michael Chen",
    position: "Founder, DataViz Solutions",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 3,
    content:
      "Ram transformed our outdated website into a modern, responsive platform that has significantly increased our user engagement. His creative approach and technical skills are truly outstanding.",
    name: "Priya Patel",
    position: "Marketing Director, GrowthHub",
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 4,
    content:
      "I've worked with many developers, but Ram stands out for his ability to translate complex requirements into elegant solutions. He's not just a coder, but a true problem solver who thinks about the business impact of his work.",
    name: "David Wilson",
    position: "Product Manager, InnovateTech",
    image: "/placeholder.svg?height=100&width=100",
  },
]

export default function Testimonials() {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!autoplay || paused) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay, paused])

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const activeTestimonial = testimonials[current]

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Testimonials
          </span>
        </FadeIn>

        <SectionTitle>{t("testimonials.title")}</SectionTitle>

        <FadeIn delay={2}>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-6">
            {t("testimonials.description")}
          </p>
          <div className="flex justify-center mb-12">
            <TestimonialForm />
          </div>
        </FadeIn>

        <div
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="absolute -top-10 left-0 text-orange-500/20 dark:text-orange-500/10">
            <Quote size={80} />
          </div>

          {/* Live region announces testimonial changes for screen readers */}
          <div className="sr-only" role="status" aria-live="polite">
            Testimonial {current + 1} of {testimonials.length}, from {activeTestimonial.name}
          </div>

          <div className="relative overflow-hidden min-h-[300px] md:min-h-[250px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-background/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-border/60"
              >
                <blockquote className="text-lg mb-6 italic relative z-10">
                  &ldquo;{activeTestimonial.content}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-orange-500/20">
                    <Image
                      src={activeTestimonial.image || "/placeholder.svg"}
                      alt={activeTestimonial.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <cite className="not-italic">
                    <h4 className="font-semibold">{activeTestimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{activeTestimonial.position}</p>
                  </cite>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Previous testimonial</span>
            </Button>

            <div className="flex gap-2 items-center">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  onClick={() => setCurrent(index)}
                  className={`rounded-full transition-all ${
                    index === current ? "w-6 h-2.5 bg-orange-500" : "w-2.5 h-2.5 bg-orange-500/20 hover:bg-orange-500/40"
                  }`}
                  aria-label={`Go to testimonial from ${testimonial.name}`}
                  aria-current={index === current ? "true" : undefined}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full border-orange-500/30 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
              <span className="sr-only">Next testimonial</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAutoplay((prev) => !prev)}
              className="rounded-full ml-2"
            >
              {autoplay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="sr-only">{autoplay ? "Pause autoplay" : "Resume autoplay"}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
