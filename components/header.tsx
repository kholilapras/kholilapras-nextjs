"use client"

import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { accentColors, type AccentColor, useTheme } from "@/contexts/theme-context"
import { useLanguage } from "@/contexts/language-context"

export function Header() {
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false)
  const { theme, setTheme, accentColor, setAccentColor } = useTheme()
  const { language, setLanguage } = useLanguage()
  const paletteLabels = language === "id"
    ? { blue: "Biru", red: "Merah", green: "Hijau", purple: "Ungu", orange: "Oranye" }
    : { blue: "Blue", red: "Red", green: "Green", purple: "Purple", orange: "Orange" }

  return (
    <header className="fixed top-4 right-4 z-50 flex flex-wrap justify-end gap-2">
      <DropdownMenu open={paletteMenuOpen} onOpenChange={setPaletteMenuOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label={language === "id" ? `Ubah warna: ${paletteLabels[accentColor]}` : `Change color: ${paletteLabels[accentColor]}`}
            title={language === "id" ? `Warna: ${paletteLabels[accentColor]}` : `Color: ${paletteLabels[accentColor]}`}
            className="palette-picker-trigger size-9 border-border bg-background/90 p-2 shadow-sm"
          >
            <span aria-hidden="true" className={`palette-swatch palette-swatch-${accentColor}`} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="palette-menu-content min-w-0 p-1">
          <DropdownMenuRadioGroup
            value={accentColor}
            onValueChange={(value) => {
              setAccentColor(value as AccentColor)
              setPaletteMenuOpen(false)
            }}
          >
            {accentColors.map((color) => (
              <DropdownMenuRadioItem
                key={color}
                value={color}
                aria-label={paletteLabels[color]}
                textValue={paletteLabels[color]}
                onSelect={() => setPaletteMenuOpen(false)}
                className="palette-picker-option size-9 justify-center p-0"
              >
                <span aria-hidden="true" className={`palette-swatch palette-swatch-${color}`} />
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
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
