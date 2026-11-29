import { MoonIcon, SunIcon } from "lucide-react"

import { PasswordGenerator } from "@/components/password-generator"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-lg flex-col justify-center gap-6 p-4">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Password Generator</h1>
          <p className="text-sm text-muted-foreground">
            Generated in your browser. Passwords are never sent or saved by this app.
          </p>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </Button>
      </header>
      <PasswordGenerator />
    </main>
  )
}
