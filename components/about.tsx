"use client"

import { GraduationCap, Briefcase, Heart } from "lucide-react"
import { SectionTitle, FadeIn, SlideIn } from "./motion-wrapper"

const aboutCards = [
  {
    icon: GraduationCap,
    title: "Education",
    items: [
      "TODO: Degree & field",
      "TODO: Institution name",
      "TODO: Year range",
    ],
  },
  {
    icon: Briefcase,
    title: "Experience",
    items: ["Senior Developer at RunAsh", "Tech Lead at RunAsh AI", "Freelance Developer"],
  },
  {
    icon: Heart,
    title: "Interests",
    items: ["Open Source Contribution", "UI/UX Design", "Artificial Intelligence"],
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            About
          </span>
        </FadeIn>

        <SectionTitle>About Me</SectionTitle>

        <FadeIn delay={2} className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            I'm a passionate developer with expertise in building modern web applications. With a
            strong foundation in both frontend and backend technologies, I create seamless,
            user-friendly experiences that solve real-world problems.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            My journey in tech began 10 years ago, and since then, I've worked on various projects
            ranging from e-commerce platforms to complex enterprise solutions. I'm constantly
            learning and adapting to new technologies to stay at the forefront of web development.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {aboutCards.map((card, index) => {
            const Icon = card.icon
            return (
              <SlideIn key={card.title} delay={3 + index}>
                <div className="group h-full rounded-xl border border-border/60 bg-background/80 backdrop-blur-sm p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_20px_40px_-20px_rgba(249,115,22,0.2)]">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <ul className="space-y-1.5">
                    {card.items.map((item) => (
                      <li key={item} className="text-muted-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SlideIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
