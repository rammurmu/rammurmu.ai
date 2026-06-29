"use client"

import Link from "next/link"
import { Github, Linkedin, Twitter } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const socialLinks = [
  { name: "GitHub", href: "https://github.com/rammurmu", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/rammurmu", icon: Linkedin },
  { name: "Twitter", href: "https://x.com/_rammurmu", icon: Twitter },
  // { name: "Instagram", href: "https://instagram.com/rammurmu", icon: Instagram },
]

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/50 backdrop-blur-sm py-12 border-t border-border/60">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <Link href="/" className="text-2xl font-bold tracking-tight transition-opacity hover:opacity-80">
              Ram<span className="text-primary">Murmu</span>
            </Link>
            <p className="text-muted-foreground mt-2 max-w-md text-sm">
              Full-stack developer building thoughtful web experiences.
            </p>
          </div>

          <nav aria-label="Social media links" className="flex gap-3">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/80 border border-border/60 text-foreground/80 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:-translate-y-0.5 transition-all duration-200"
              >
                <Icon className="h-5 w-5" />
                <span className="sr-only">{name}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-border/60 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} Ram Murmu. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  )
}
