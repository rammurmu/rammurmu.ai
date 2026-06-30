"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { subscribeToNewsletter } from "@/actions/newsletter"
import { motion, AnimatePresence } from "framer-motion"

export default function Newsletter() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formState, setFormState] = useState<{
    success?: boolean
    message?: string
  } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormState(null)

    const formData = new FormData(e.currentTarget)
    const response = await subscribeToNewsletter(formData)

    setFormState(response)
    setIsSubmitting(false)

    if (response.success && formRef.current) {
      formRef.current.reset()
    }
  }

  return (
    <section className="relative py-16 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full opacity-[0.05] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-background/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-border/60">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Subscribe to My Newsletter</h2>
            <p className="text-muted-foreground">
              Get the latest articles, tutorials, and updates delivered straight to your inbox.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {formState?.success ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                role="status"
                aria-live="polite"
                className="text-center py-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 mb-4">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Subscription Successful!</h3>
                <p className="text-muted-foreground">{formState.message}</p>
                <Button className="mt-4" variant="outline" onClick={() => setFormState(null)}>
                  Subscribe Another Email
                </Button>
              </motion.div>
            ) : (
              <motion.form
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="flex-grow">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                    aria-invalid={formState?.success === false ? "true" : undefined}
                    className={`w-full ${
                      formState?.success === false ? "border-destructive focus-visible:ring-destructive" : ""
                    }`}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      Subscribing...
                      <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Subscribe
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {formState?.success === false && (
            <div
              role="alert"
              aria-live="assertive"
              className="mt-3 p-3 rounded-md bg-destructive/10 text-destructive flex items-start gap-2"
            >
              <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
              <p>{formState.message}</p>
            </div>
          )}

          <p className="text-xs text-muted-foreground mt-4 text-center">
            By subscribing, you agree to receive emails from me. You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  )
}
