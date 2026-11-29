import { useEffect, useState } from "react"
import { readStorage, writeStorage } from "@/lib/storage"

type Theme = "light" | "dark"

function getInitialTheme(): Theme {
  const saved = readStorage("theme")
  if (saved === "light" || saved === "dark") return saved
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    writeStorage("theme", next)
  }

  return { theme, toggleTheme }
}
