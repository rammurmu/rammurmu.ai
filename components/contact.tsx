"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle, Upload, X, FileText } from "lucide-react"
import { submitContactForm } from "@/actions/contact"
import { SectionTitle, FadeIn, SlideIn } from "./motion-wrapper"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/context/language-context"

type FormState = {
  errors: {
    path: string | number
    message: string
  }[]
  success: boolean
  message: string
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5MB

export default function Contact() {
  const { t } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formState, setFormState] = useState<FormState | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (fileError) return

    setIsSubmitting(true)
    setFormState(null)

    const formData = new FormData(e.currentTarget)
    const response = await submitContactForm(formData)

    setFormState(response as FormState)
    setIsSubmitting(false)

    if (response.success && formRef.current) {
      formRef.current.reset()
      setFile(null)
      setFileError(null)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (!selected) return

    if (selected.size > MAX_FILE_SIZE_BYTES) {
      setFileError(`"${selected.name}" is too large. Maximum file size is 5MB.`)
      setFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
      return
    }

    setFileError(null)
    setFile(selected)
  }

  const handleRemoveFile = () => {
    setFile(null)
    setFileError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const getFieldError = (fieldName: string) => {
    if (!formState?.errors) return null
    return formState.errors.find((error) => error.path === fieldName)?.message
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " bytes"
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB"
    else return (bytes / 1048576).toFixed(1) + " MB"
  }

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[650px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Get In Touch
          </span>
        </FadeIn>

        <SectionTitle>{t("contact.title")}</SectionTitle>

        <FadeIn delay={2}>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
            {t("contact.description")}
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <SlideIn delay={3} className="md:col-span-2 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-orange-500/10 text-orange-500">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{t("contact.location")}</h3>
                <p className="text-muted-foreground">RunAsh, Jharkhand, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-orange-500/10 text-orange-500">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{t("contact.email")}</h3>
                <a href="mailto:rammurmu@runash.in" className="text-muted-foreground hover:text-orange-500 transition-colors">
                  rammurmu@runash.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-orange-500/10 text-orange-500">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{t("contact.phone")}</h3>
                <a href="tel:+918987724121" className="text-muted-foreground hover:text-orange-500 transition-colors">
                  +91 89877 24121
                </a>
              </div>
            </div>
          </SlideIn>

          <FadeIn
            delay={4}
            className="md:col-span-3 bg-background/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-border/60"
          >
            {formState?.success ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                aria-live="polite"
                className="text-center py-8"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 mb-4">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t("contact.success")}</h3>
                <p className="text-muted-foreground">{formState.message}</p>
                <Button className="mt-6" variant="outline" onClick={() => setFormState(null)}>
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
                {formState?.success === false && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="p-3 rounded-md bg-destructive/10 text-destructive flex items-start gap-2 mb-4"
                  >
                    <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{formState.message}</p>
                      {formState.errors && formState.errors.length > 0 && (
                        <ul className="list-disc list-inside text-sm mt-1">
                          {formState.errors.map((error, i) => (
                            <li key={`${error.path}-${i}`}>{error.message}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      {t("contact.name")}
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      placeholder={t("contact.name")}
                      required
                      aria-invalid={getFieldError("name") ? "true" : undefined}
                      aria-describedby={getFieldError("name") ? "contact-name-error" : undefined}
                      className={getFieldError("name") ? "border-destructive" : ""}
                    />
                    {getFieldError("name") && (
                      <p id="contact-name-error" className="text-destructive text-sm mt-1">
                        {getFieldError("name")}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      {t("contact.email")}
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder={t("contact.email")}
                      required
                      aria-invalid={getFieldError("email") ? "true" : undefined}
                      aria-describedby={getFieldError("email") ? "contact-email-error" : undefined}
                      className={getFieldError("email") ? "border-destructive" : ""}
                    />
                    {getFieldError("email") && (
                      <p id="contact-email-error" className="text-destructive text-sm mt-1">
                        {getFieldError("email")}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="sr-only">
                    {t("contact.subject")}
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    placeholder={t("contact.subject")}
                    required
                    aria-invalid={getFieldError("subject") ? "true" : undefined}
                    aria-describedby={getFieldError("subject") ? "contact-subject-error" : undefined}
                    className={getFieldError("subject") ? "border-destructive" : ""}
                  />
                  {getFieldError("subject") && (
                    <p id="contact-subject-error" className="text-destructive text-sm mt-1">
                      {getFieldError("subject")}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    {t("contact.message")}
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder={t("contact.message")}
                    rows={5}
                    required
                    aria-invalid={getFieldError("message") ? "true" : undefined}
                    aria-describedby={getFieldError("message") ? "contact-message-error" : undefined}
                    className={getFieldError("message") ? "border-destructive" : ""}
                  />
                  {getFieldError("message") && (
                    <p id="contact-message-error" className="text-destructive text-sm mt-1">
                      {getFieldError("message")}
                    </p>
                  )}
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <div className="text-sm font-medium">Attachment (optional)</div>
                  <div className="flex items-center gap-2">
                    <Input
                      ref={fileInputRef}
                      type="file"
                      name="file"
                      id="file"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full justify-start border-orange-500/30 hover:border-orange-500/50"
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      {file ? "Change file" : "Upload file"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Accepted file types: PDF, Word, Images (max 5MB)</p>

                  {fileError && (
                    <p role="alert" className="text-destructive text-sm flex items-center gap-1.5">
                      <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                      {fileError}
                    </p>
                  )}

                  <AnimatePresence>
                    {file && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-between p-2 bg-muted rounded-md"
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FileText className="h-4 w-4 flex-shrink-0 text-orange-500" />
                          <span className="text-sm truncate">{file.name}</span>
                          <span className="text-xs text-muted-foreground">{formatFileSize(file.size)}</span>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={handleRemoveFile}
                        >
                          <X className="h-4 w-4" />
                          <span className="sr-only">Remove file</span>
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-70"
                    disabled={isSubmitting || !!fileError}
                  >
                    {isSubmitting ? "Sending..." : t("contact.send")}
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  )
          }
