"use client"

import type React from "react"

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react"

type Theme = "dark" | "light"
type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}
type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "dark",
  setTheme: () => undefined,
}
const subscribers = new Map<string, Set<() => void>>()
const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

function getThemeSnapshot(storageKey: string, defaultTheme: Theme): Theme {
  const storedTheme = typeof window === "undefined" ? null : window.localStorage.getItem(storageKey)
  return storedTheme === "light" || storedTheme === "dark" ? storedTheme : defaultTheme
}

function subscribeToTheme(storageKey: string, onStoreChange: () => void) {
  const keySubscribers = subscribers.get(storageKey) ?? new Set<() => void>()
  keySubscribers.add(onStoreChange)
  subscribers.set(storageKey, keySubscribers)

  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) onStoreChange()
  }
  window.addEventListener("storage", handleStorage)

  return () => {
    keySubscribers.delete(onStoreChange)
    if (keySubscribers.size === 0) subscribers.delete(storageKey)
    window.removeEventListener("storage", handleStorage)
  }
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "portfolio-theme",
}: ThemeProviderProps) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeToTheme(storageKey, onStoreChange),
    [storageKey],
  )
  const getSnapshot = useCallback(
    () => getThemeSnapshot(storageKey, defaultTheme),
    [storageKey, defaultTheme],
  )
  const getServerSnapshot = useCallback(() => defaultTheme, [defaultTheme])
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      window.localStorage.setItem(storageKey, nextTheme)
      subscribers.get(storageKey)?.forEach((notify) => notify())
    },
    [storageKey],
  )
  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
