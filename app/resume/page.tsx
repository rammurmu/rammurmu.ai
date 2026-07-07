"use client"

import { useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft, Download, Printer, Mail, Phone, MapPin,
  Globe, Briefcase, GraduationCap, Award, Linkedin,
  ExternalLink
} from "lucide-react"
import { motion } from "framer-motion"

export default function ResumePage() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault()
        window.print()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl print:hidden"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4 max-w-4xl">
        {/* Toolbar — hidden on print */}
        <div className="flex justify-between items-center mb-8 print:hidden">
          <Button asChild variant="ghost" className="group -ml-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Portfolio
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.print()} className="group border-orange-500/30 hover:border-orange-500/50">
              <Printer className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              Print
              <span className="ml-2 text-xs text-muted-foreground">(Ctrl+P)</span>
            </Button>
            <Button asChild className="group bg-orange-500 hover:bg-orange-600 text-white">
              <a href="/Ram_Murmu_Resume.pdf" download="Ram_Murmu_Resume.pdf">
                <Download className="mr-2 h-4 w-4 group-hover:translate-y-[-2px] transition-transform" />
                Download PDF
              </a>
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-background/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-border/60 print:shadow-none print:border-none print:p-0 print:bg-white print:rounded-none"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-6 mb-8 print:mb-6">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-orange-500/20 shadow-xl mx-auto md:mx-0 flex-shrink-0 print:border-none print:shadow-none">
              <Image
                src="/rammurmu.jpg"
                alt="Ram Murmu"
                fill
                sizes="128px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold mb-1 print:text-2xl">Ram Murmu</h1>
              <p className="text-lg text-orange-500 font-medium mb-1 print:text-base print:text-black">
                Founder &amp; CEO, RunAsh AI
              </p>
              <p className="text-sm text-muted-foreground mb-4 print:text-black print:mb-2">
                Y Combinator Applicant · AI &amp; Generative Video Systems
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center md:justify-start text-sm print:text-xs">
                <a href="mailto:teamstartuprunash@gmail.com" className="flex items-center gap-1 text-muted-foreground hover:text-orange-500 transition-colors print:text-black">
                  <Mail className="h-3.5 w-3.5" />
                  teamstartuprunash@gmail.com
                </a>
                <a href="tel:+918987724121" className="flex items-center gap-1 text-muted-foreground hover:text-orange-500 transition-colors print:text-black">
                  <Phone className="h-3.5 w-3.5" />
                  +91 89877 24121
                </a>
                <span className="flex items-center gap-1 text-muted-foreground print:text-black">
                  <MapPin className="h-3.5 w-3.5" />
                  Bokaro, Jharkhand, India
                </span>
                <a href="https://rammurmu.runash.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-orange-500 transition-colors print:text-black">
                  <Globe className="h-3.5 w-3.5" />
                  rammurmu.runash.in
                </a>
                <a href="https://linkedin.com/in/rammurmu" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-orange-500 transition-colors print:text-black">
                  <Linkedin className="h-3.5 w-3.5" />
                  linkedin.com/in/rammurmu
                </a>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 print:mb-6">
            <h2 className="text-xl font-semibold mb-3 border-b border-border/60 pb-2 print:text-lg print:border-black">
              Summary
            </h2>
            <p className="text-muted-foreground leading-relaxed print:text-black print:text-sm">
              Founder &amp; CEO of RunAsh AI, building AI systems that generate live demonstration videos directly
              from text prompts. Focused on Generative AI, AI video generation, and intelligent automation platforms
              for creators, sellers, and businesses. Y Combinator applicant. Building technology products since 2017,
              currently leading development of live streaming infrastructure, generative AI systems, and AI-powered
              media tools.
            </p>
          </div>

          {/* Skills */}
          <div className="mb-8 print:mb-6">
            <h2 className="text-xl font-semibold mb-3 border-b border-border/60 pb-2 print:text-lg print:border-black">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:gap-2">
              {[
                { label: "AI / ML", value: "PyTorch, TensorFlow, Transformers, OpenCV, Keras, Hugging Face, LLMs, NLP, Computer Vision" },
                { label: "Frontend", value: "React, Next.js, TypeScript, Tailwind CSS, WebRTC, Socket.io" },
                { label: "Backend", value: "Node.js, Express, PostgreSQL, MongoDB, REST, GraphQL, WebSockets" },
                { label: "Infrastructure", value: "Docker, AWS, CI/CD, RTMP, Video Streaming, Vercel" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <h3 className="font-medium mb-1 text-sm print:text-xs text-orange-500 print:text-black">{label}</h3>
                  <p className="text-muted-foreground text-sm print:text-black print:text-xs">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div className="mb-8 print:mb-6 print:break-before-avoid">
            <h2 className="text-xl font-semibold mb-3 border-b border-border/60 pb-2 print:text-lg print:border-black">
              Experience
            </h2>
            <div className="space-y-6 print:space-y-4">
              <div className="print:break-inside-avoid">
                <div className="flex items-start justify-between mb-1 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-orange-500 print:text-black flex-shrink-0" />
                    <h3 className="font-semibold">Founder &amp; CEO</h3>
                  </div>
                  <span className="text-sm text-muted-foreground print:text-black">April 2021 – Present</span>
                </div>
                <p className="font-medium text-orange-500 mb-2 text-sm print:text-black">RunAsh AI · Bokaro, Jharkhand</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm print:text-black print:text-xs">
                  <li>Building AI systems that generate live demonstration videos from text prompts</li>
                  <li>Developing tools for creators to bring ideas to life visually using Generative AI</li>
                  <li>Leading product development across RunAsh Commerce, RunAsh Live, RunAshChat, and RunAsh AI Labs</li>
                  <li>Leading AI research into LLMs, NLP, video classification, and real-time video synthesis</li>
                  <li>Applied research in transformer models, computer vision, and agentic live-commerce workflows</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-8 print:mb-6 print:break-before-avoid">
            <h2 className="text-xl font-semibold mb-3 border-b border-border/60 pb-2 print:text-lg print:border-black">
              Education
            </h2>
            <div className="space-y-4 print:space-y-3">
              <div className="print:break-inside-avoid">
                <div className="flex items-start justify-between mb-1 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-orange-500 print:text-black flex-shrink-0" />
                    <h3 className="font-semibold">Bachelor of Science, Computer Science</h3>
                  </div>
                  <span className="text-sm text-muted-foreground print:text-black">2014 – 2026</span>
                </div>
                <p className="font-medium text-orange-500 text-sm mb-1 print:text-black">
                  Massachusetts Institute of Technology · Cambridge, MA
                </p>
                <p className="text-muted-foreground text-sm print:text-black print:text-xs">
                  Focused on AI, database systems, software engineering, and artificial intelligence.
                  Working capstone project on live streaming platform development.
                </p>
              </div>
              <div className="print:break-inside-avoid">
                <div className="flex items-start justify-between mb-1 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-orange-500 print:text-black flex-shrink-0" />
                    <h3 className="font-semibold">Startup School Participant</h3>
                  </div>
                  <span className="text-sm text-muted-foreground print:text-black">2020 – 2026</span>
                </div>
                <p className="font-medium text-orange-500 text-sm mb-1 print:text-black">
                  Y Combinator · San Francisco, CA
                </p>
                <p className="text-muted-foreground text-sm print:text-black print:text-xs">
                  Completed Y Combinator Startup School program; active Y Combinator applicant.
                </p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-8 print:mb-6 print:break-inside-avoid">
            <h2 className="text-xl font-semibold mb-3 border-b border-border/60 pb-2 print:text-lg print:border-black">
              Certifications
            </h2>
            <div className="space-y-2">
              {[
                { name: "Kaggle Certification", org: "Kaggle" },
                { name: "Deep Agents", org: "Deep Learning Institute" },
                { name: "Hugging Face Certification", org: "Hugging Face" },
              ].map(({ name, org }) => (
                <div key={name} className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-orange-500 print:text-black flex-shrink-0" />
                  <span className="font-medium text-sm">{name}</span>
                  <span className="text-sm text-muted-foreground print:text-black">· {org}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div className="print:mb-6 print:break-inside-avoid">
            <h2 className="text-xl font-semibold mb-3 border-b border-border/60 pb-2 print:text-lg print:border-black">
              Featured Projects
            </h2>
            <div className="space-y-4 print:space-y-3">
              {[
                {
                  name: "RunAsh AI Labs",
                  url: "https://runash.in/ai",
                  stack: "PyTorch · Transformers · Computer Vision · TensorFlow",
                  desc: "Applied research lab building state-of-the-art transformer models and real-time video synthesis for the next generation of digital interaction.",
                },
                {
                  name: "RunAsh Live",
                  url: "https://live.runash.in",
                  stack: "WebRTC · PostgreSQL · Socket.io · Shadcn UI",
                  desc: "AI-driven live streaming ecosystem for Shop-tainment, integrating real-time inventory management with low-latency video.",
                },
                {
                  name: "RunAsh Commerce",
                  url: "https://runash.in/commerce",
                  stack: "Next.js · Stripe · PostgreSQL · Tailwind CSS",
                  desc: "Agentic live-commerce platform championing eco-friendly products through high-engagement live interactions.",
                },
                {
                  name: "RunAshChat",
                  url: "https://runash.in/chat",
                  stack: "Vercel AI SDK · Express · Socket.io · PostgreSQL",
                  desc: "Conversational AI bridging consumers and sustainable living with automated retail support and personalized organic-product advice.",
                },
              ].map(({ name, url, stack, desc }) => (
                <div key={name} className="print:break-inside-avoid">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-semibold">{name}</h3>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-600 print:hidden">
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span className="sr-only">Visit {name}</span>
                    </a>
                  </div>
                  <p className="text-xs text-orange-500 mb-1 print:text-black">{stack}</p>
                  <p className="text-muted-foreground text-sm print:text-black print:text-xs">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            margin: 0.5in;
            size: portrait;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
            color: black !important;
            background: white !important;
          }
          nav, footer, .print-hidden {
            display: none !important;
          }
          h1, h2, h3, h4, h5, h6, p, li, span, a {
            color: black !important;
          }
          a {
            text-decoration: none !important;
          }
          .border-b {
            border-color: #ccc !important;
          }
          .print-break-before { break-before: page; }
          .print-break-after  { break-after: page; }
          .print-break-inside-avoid { break-inside: avoid; }
        }
      `}</style>
    </main>
  )
            }
