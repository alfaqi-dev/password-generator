import { CHARACTER_TYPES, DEFAULT_OPTIONS, clampLength, type PasswordOptions } from "@/lib/password"

// localStorage can throw (blocked storage, some private modes), so every access is guarded.
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Saving preferences is optional.
  }
}

const OPTIONS_KEY = "password-options"

/** Loads saved settings, falling back to the default for anything invalid. */
export function loadOptions(): PasswordOptions {
  try {
    const saved = JSON.parse(readStorage(OPTIONS_KEY) ?? "{}") as Partial<PasswordOptions>
    const types = { ...DEFAULT_OPTIONS.types }
    for (const type of CHARACTER_TYPES) {
      const value = saved.types?.[type]
      if (typeof value === "boolean") types[type] = value
    }
    return {
      length: typeof saved.length === "number" ? clampLength(saved.length) : DEFAULT_OPTIONS.length,
      types,
      symbols: typeof saved.symbols === "string" ? saved.symbols : DEFAULT_OPTIONS.symbols,
      excludeAmbiguous: saved.excludeAmbiguous === true,
    }
  } catch {
    return DEFAULT_OPTIONS
  }
}

/** Only settings are stored. Generated passwords never are. */
export function saveOptions(options: PasswordOptions): void {
  writeStorage(OPTIONS_KEY, JSON.stringify(options))
}
