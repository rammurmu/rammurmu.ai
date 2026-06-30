"use client"

import { motion } from "framer-motion"
import { SectionTitle, FadeIn } from "./motion-wrapper"
import { Briefcase, GraduationCap } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const timelineItems = [
  {
    id: 1,
    title: "Senior Developer",
    company: "Runash Sons of Industries",
    location: "Bharat, IN",
    period: "2017 - Present",
    startYear: 2017,
    description:
      "Led the full stack development team in building scalable web applications. Implemented modern frontend architecture using React and Next.js. Improved performance and accessibility across all projects.",
    type: "work",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Runash DIT Pvt Ltd.",
    location: "India, IN",
    period: "2021 - Present",
    startYear: 2021,
    description:
      "Developed full-stack applications using React, Node.js, and MongoDB. Collaborated with design and product teams to deliver high-quality user experiences. Implemented CI/CD pipelines for automated testing and deployment.",
    type: "work",
  },
  {
    id: 3,
    title: "Intermediate of Commerce",
    institution: "Institute of Ranchi University",
    location: "Ranchi, JH",
    period: "2011 - Present",
    startYear: 2011,
    description:
      "Developing a foundational understanding of key business disciplines and principles including Accounting, Economics, Business Studies, and Finance. Providing a comprehensive introduction to the world of business and trade.",
    type: "education",
  },
  {
    id: 4,
    title: "Senior Developer",
    company: "RunAsh AI",
    location: "San Francisco, CA",
    period: "2025 - Present",
    startYear: 2025,
    description:
      "Research and development in LLMs, NLP, and video classification using TensorFlow, PyTorch, Transformer, Keras, OpenCV, and Python. Building responsible AI for humanity.",
    type: "work",
  },
  {
    id: 5,
    title: "Bachelor's in Computer Science",
    institution: "Massachusetts Institute of Technology",
    location: "Cambridge, MA, USA",
    period: "2014 - Present",
    startYear: 2014,
    description:
      "Focused on AI and database systems. Specialized in Software Engineering and Artificial Intelligence. Working capstone project on live streaming platform development.",
    type: "education",
  },
]

const sortedTimelineItems = [...timelineItems].sort((a, b) => b.startYear - a.startYear)

export default function Timeline() {
  const { t } = useLanguage()

  return (
    <section id="timeline" className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Journey
          </span>
        </FadeIn>

        <SectionTitle>Experience & Education</SectionTitle>

        <FadeIn delay={2}>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16">
            My professional journey and educational background that have shaped my skills and expertise.
          </p>
        </FadeIn>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500/60 via-orange-500/30 to-transparent md:-translate-x-px" />

          {sortedTimelineItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative mb-12 md:mb-8 ${
                index % 2 === 0 ? "md:ml-auto md:pl-8 md:pr-0" : "md:mr-auto md:pr-8 md:pl-0"
              } pl-12 md:w-1/2`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-0 md:left-auto ${
                  index % 2 === 0 ? "md:left-0" : "md:right-0"
                } top-0 w-9 h-9 rounded-full bg-background border-4 border-orange-500/70 flex items-center justify-center text-orange-500 transform translate-x-[-18px] shadow-sm`}
              >
                {item.type === "work" ? <Briefcase className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
              </div>

              {/* Content */}
              <div
                className={`bg-background/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-border/60 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_20px_40px_-20px_rgba(249,115,22,0.2)] ${
                  index % 2 !== 0 ? "md:text-right" : ""
                }`}
              >
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 ${
                    index % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {item.type === "work" ? (
                    <Briefcase className="h-3 w-3" />
                  ) : (
                    <GraduationCap className="h-3 w-3" />
                  )}
                  {item.period}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-primary font-medium">
                  {item.type === "work" ? item.company : item.institution} • {item.location}
                </p>
                <p className="text-muted-foreground mt-2 text-left">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
                    }
