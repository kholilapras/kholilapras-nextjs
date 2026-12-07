"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light"

export const accentColors = ["blue", "red", "green", "purple", "orange"] as const
export type AccentColor = (typeof accentColors)[number]

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  accentColor: AccentColor
  setAccentColor: (color: AccentColor) => void
}

const initialState: ThemeProviderState = {
  theme: "dark",
  setTheme: () => null,
  accentColor: "blue",
  setAccentColor: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "portfolio-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [accentColor, setAccentColorState] = useState<AccentColor>("blue")

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  useEffect(() => {
    window.document.documentElement.dataset.accent = accentColor
  }, [accentColor])

  useEffect(() => {
    const storedTheme = localStorage.getItem(storageKey) as Theme
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme)
    }

    const storedAccent = localStorage.getItem("portfolio-accent")
    if (accentColors.includes(storedAccent as AccentColor)) {
      setAccentColorState(storedAccent as AccentColor)
    }
  }, [storageKey])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setTheme(theme)
    },
    accentColor,
    setAccentColor: (color: AccentColor) => {
      localStorage.setItem("portfolio-accent", color)
      setAccentColorState(color)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
