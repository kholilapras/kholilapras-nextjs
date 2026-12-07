"use client"

import type React from "react"

import { createContext, useContext, useMemo, useSyncExternalStore } from "react"
import { content, type ContentData } from "@/config/content-data"
import { projects, type ProjectData } from "@/config/project-data"

type Language = "en" | "id"
type LanguageContextType = {
  language: Language
  setLanguage: (language: Language) => void
  t: ContentData
  projects: ProjectData[]
}

const storageKey = "portfolio-language"
const subscribers = new Set<() => void>()
const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function getLanguageSnapshot(): Language {
  return typeof window !== "undefined" && window.localStorage.getItem(storageKey) === "id" ? "id" : "en"
}

function subscribeToLanguage(onStoreChange: () => void) {
  subscribers.add(onStoreChange)
  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) onStoreChange()
  }
  window.addEventListener("storage", handleStorage)

  return () => {
    subscribers.delete(onStoreChange)
    window.removeEventListener("storage", handleStorage)
  }
}

function saveLanguage(language: Language) {
  window.localStorage.setItem(storageKey, language)
  subscribers.forEach((notify) => notify())
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribeToLanguage, getLanguageSnapshot, () => "en")
  const value = useMemo(
    () => ({
      language,
      setLanguage: saveLanguage,
      t: content[language],
      projects: projects[language],
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
