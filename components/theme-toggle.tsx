"use client"

import { Moon, Sun, Laptop, Check, Languages, Palette } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useEffect, useState, useId } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import LanguageSwitcher from "@/components/language-switcher"
import ThemeCustomizer from "@/components/theme-customizer"

const THEMES = [
  { value: "light",  label: "Light",  Icon: Sun   },
  { value: "dark",   label: "Dark",   Icon: Moon  },
  { value: "system", label: "System", Icon: Laptop },
] as const

type ThemeValue = typeof THEMES[number]["value"]

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  // Scoped layoutId so multiple ThemeToggle instances don't fight over
  // the same Framer Motion shared layout animation
  const uid = useId()

  // next-themes requires a mount guard to avoid SSR hydration mismatch
  // Render a fixed-size skeleton button so layout doesn't shift
  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="relative rounded-full w-10 h-10"
        aria-label="Theme"
        disabled
      />
    )
  }

  const ActiveIcon =
    THEMES.find((t) => t.value === theme)?.Icon ?? Laptop

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-full w-10 h-10 overflow-hidden"
          aria-label="Change theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0,   opacity: 1 }}
              exit={{   y:  24, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <ActiveIcon className="h-5 w-5" />
            </motion.span>
          </AnimatePresence>

          {/* Tap-ripple ring */}
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full"
            style={{ background: "rgba(249,115,22,0.12)" }}
            initial={{ scale: 0.7, opacity: 0 }}
            whileTap={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18 }}
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-[160px]">
        {/* Theme options */}
        {THEMES.map(({ value, label, Icon }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => setTheme(value)}
            className="cursor-pointer gap-2"
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="flex-1">{label}</span>
            {theme === value && (
              <motion.span
                layoutId={`${uid}-check`}
                className="text-orange-500"
              >
                <Check className="h-3.5 w-3.5" />
              </motion.span>
            )}
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        {/*
          LanguageSwitcher — rendered inside a sub-menu so Radix manages
          the open/close lifecycle and keyboard navigation correctly.
          The sub-menu trigger stays in the main dropdown; the content
          mounts in a separate Radix portal, avoiding interactive nesting.
        */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="cursor-pointer gap-2">
            <Languages className="h-4 w-4 shrink-0" />
            <span>Language</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <LanguageSwitcher />
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        {/*
          ThemeCustomizer — same pattern: sub-menu keeps the interactive
          component in its own Radix portal, not as a child of DropdownMenuItem.
        */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="cursor-pointer gap-2">
            <Palette className="h-4 w-4 shrink-0" />
            <span>Customize</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <ThemeCustomizer />
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
