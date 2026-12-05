"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { accentColors, type AccentColor, useTheme } from "@/contexts/theme-context"
import { useLanguage } from "@/contexts/language-context"

export function Header() {
  const { theme, setTheme, accentColor, setAccentColor } = useTheme()
  const { language, setLanguage } = useLanguage()
  const paletteLabels = language === "id"
    ? { blue: "Biru", red: "Merah", green: "Hijau", purple: "Ungu", orange: "Oranye" }
    : { blue: "Blue", red: "Red", green: "Green", purple: "Purple", orange: "Orange" }

  return (
    <header className="fixed top-4 right-4 z-50 flex flex-wrap justify-end gap-2">
      <label className="sr-only" htmlFor="accent-color">
        {language === "id" ? "Warna kartu dan tombol" : "Card and button colors"}
      </label>
      <select
        id="accent-color"
        value={accentColor}
        onChange={(event) => setAccentColor(event.currentTarget.value as AccentColor)}
        className="palette-select h-9 w-24 rounded-md border border-border bg-background px-2 text-sm font-medium text-foreground shadow-sm"
      >
        {accentColors.map((color) => (
          <option key={color} value={color}>
            {paletteLabels[color]}
          </option>
        ))}
      </select>
      <Button
        variant="default"
        size="sm"
        onClick={() => setLanguage(language === "en" ? "id" : "en")}
        className="bg-foreground text-background hover:scale-105 transition-all duration-200 hover:shadow-lg border-0 hover:bg-muted-foreground font-bold"
      >
        {language.toUpperCase()}
      </Button>
      <Button
        variant="default"
        size="sm"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="bg-foreground text-background hover:shadow-lg border-0 hover:bg-muted-foreground transition-colors duration-200"
      >
        {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </Button>
    </header>
  )
}
