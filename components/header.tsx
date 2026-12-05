"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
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
      <ToggleGroup
        type="single"
        value={accentColor}
        onValueChange={(value) => {
          if (value) setAccentColor(value as AccentColor)
        }}
        aria-label={language === "id" ? "Warna kartu dan tombol" : "Card and button colors"}
        className="palette-picker rounded-md border border-border bg-background/90 p-1 shadow-sm"
      >
        {accentColors.map((color) => (
          <ToggleGroupItem
            key={color}
            value={color}
            aria-label={paletteLabels[color]}
            title={paletteLabels[color]}
            variant="outline"
            className="palette-picker-item size-7 rounded-full border-0 bg-transparent p-0 hover:bg-muted/40 data-[state=on]:bg-muted/40 data-[state=on]:ring-2 data-[state=on]:ring-ring data-[state=on]:ring-offset-1 data-[state=on]:ring-offset-background"
          >
            <span aria-hidden="true" className={`palette-swatch palette-swatch-${color}`} />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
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
        aria-label={
          theme === "light"
            ? language === "id" ? "Aktifkan tema gelap" : "Enable dark theme"
            : language === "id" ? "Aktifkan tema terang" : "Enable light theme"
        }
        className="bg-foreground text-background hover:shadow-lg border-0 hover:bg-muted-foreground transition-colors duration-200"
      >
        {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </Button>
    </header>
  )
}
