import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Appearance = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  appearance: Appearance;
  resolvedTheme: ResolvedTheme;
  setAppearance: (appearance: Appearance) => void;
  brand: string;
  setBrand: (brand: string) => void;
};

type ThemeProviderProps = {
  children: ReactNode;
  defaultAppearance?: Appearance;
  defaultBrand?: string;
  storageKey?: string;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getStoredString(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function getStoredValue<T extends string>(key: string, fallback: T, allowed: readonly T[]): T {
  try {
    const stored = localStorage.getItem(key);
    return allowed.includes(stored as T) ? (stored as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ThemeProvider({
  children,
  defaultAppearance = "system",
  defaultBrand = "default",
  storageKey = "vds-theme",
}: ThemeProviderProps) {
  const [appearance, setAppearance] = useState<Appearance>(() =>
    getStoredValue(`${storageKey}:appearance`, defaultAppearance, ["light", "dark", "system"] as const),
  );
  const [brand, setBrand] = useState(() => getStoredString(`${storageKey}:brand`, defaultBrand));
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemTheme(media.matches ? "dark" : "light");
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(`${storageKey}:appearance`, appearance);
      localStorage.setItem(`${storageKey}:brand`, brand);
    } catch {
      // Theme selection remains functional when storage is unavailable.
    }
  }, [appearance, brand, storageKey]);

  const resolvedTheme = appearance === "system" ? systemTheme : appearance;
  const value = useMemo(
    () => ({ appearance, resolvedTheme, setAppearance, brand, setBrand }),
    [appearance, resolvedTheme, brand],
  );

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={resolvedTheme} data-brand={brand} className="min-h-screen">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
