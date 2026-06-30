"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Cookie, X, Settings } from "lucide-react"
import Link from "next/link"

const CONSENT_KEY = "cookie-consent"

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [hasChoice, setHasChoice] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY)
    setHasChoice(!!consent)

    if (!consent) {
      const timer = setTimeout(() => setShowBanner(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem(CONSENT_KEY, "all")
    setHasChoice(true)
    setShowBanner(false)
  }

  const acceptNecessary = () => {
    localStorage.setItem(CONSENT_KEY, "necessary")
    setHasChoice(true)
    setShowBanner(false)
  }

  // Closing the banner is a non-committal dismiss, not a choice — no consent is recorded,
  // so the banner will reappear on the next visit until the user makes an explicit selection.
  const dismissWithoutChoice = useCallback(() => {
    setShowBanner(false)
  }, [])

  const reopenBanner = useCallback(() => {
    setShowBanner(true)
  }, [])

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            role="dialog"
            aria-label="Cookie consent"
            aria-describedby="cookie-consent-description"
            className="fixed bottom-0 left-0 right-0 z-50 p-4"
          >
            <div className="max-w-4xl mx-auto bg-background/95 backdrop-blur-md border border-border/60 rounded-lg shadow-lg p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-orange-500/10 text-orange-500 flex-shrink-0">
                  <Cookie className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold mb-2">Cookie Consent</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={dismissWithoutChoice}
                      className="h-8 w-8 -mt-1 -mr-1"
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Dismiss (you can choose later)</span>
                    </Button>
                  </div>
                  <p id="cookie-consent-description" className="text-muted-foreground mb-4">
                    This website uses cookies to enhance your browsing experience, serve personalized
                    content, and analyze our traffic. By clicking &ldquo;Accept All&rdquo;, you consent to
                    our use of cookies.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={acceptAll} className="bg-orange-500 hover:bg-orange-600 text-white">
                      Accept All
                    </Button>
                    <Button
                      variant="outline"
                      onClick={acceptNecessary}
                      className="border-orange-500/30 hover:border-orange-500/50"
                    >
                      Necessary Only
                    </Button>
                    <Button variant="ghost" asChild>
                      <Link href="/privacy">Privacy Policy</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent affordance to revisit cookie preferences once a choice has been made
          or the banner was dismissed without one */}
      {!showBanner && (
        <button
          onClick={reopenBanner}
          aria-label="Cookie settings"
          title="Cookie settings"
          className="fixed bottom-6 left-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/90 backdrop-blur-sm text-muted-foreground shadow-sm transition-colors hover:border-orange-500/40 hover:text-orange-500"
        >
          <Settings className="h-4 w-4" />
        </button>
      )}
    </>
  )
}
