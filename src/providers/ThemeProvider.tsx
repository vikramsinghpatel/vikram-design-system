import { createContext, useCallback, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import tokens from "../../tokens/tokens.json";

export type Appearance = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export type Brand = keyof typeof tokens.brands;
export type ThemeColorToken =
  | "--vds-color-background"
  | "--vds-color-surface"
  | "--vds-color-surface-muted"
  | "--vds-color-surface-subtle"
  | "--vds-color-surface-hover"
  | "--vds-color-surface-selected"
  | "--vds-color-foreground"
  | "--vds-color-foreground-secondary"
  | "--vds-color-foreground-tertiary"
  | "--vds-color-border"
  | "--vds-color-border-strong"
  | "--vds-color-primary"
  | "--vds-color-primary-hover"
  | "--vds-color-primary-active"
  | "--vds-color-on-primary"
  | "--vds-color-secondary"
  | "--vds-color-secondary-hover"
  | "--vds-color-secondary-active"
  | "--vds-color-secondary-foreground"
  | "--vds-color-focus"
  | "--vds-color-skeleton"
  | "--vds-color-success"
  | "--vds-color-warning"
  | "--vds-color-danger"
  | "--vds-color-on-success"
  | "--vds-color-on-warning"
  | "--vds-color-on-danger"
  | "--vds-color-selection";
export type ThemeTokenOverrides = Partial<Record<ThemeColorToken, string>>;

type ThemeContextValue = {
  appearance: Appearance;
  resolvedTheme: ResolvedTheme;
  setAppearance: (appearance: Appearance) => void;
  brand: Brand;
  setBrand: (brand: string) => void;
};

type ThemeProviderProps = {
  children: ReactNode;
  defaultAppearance?: Appearance;
  defaultBrand?: Brand;
  storageKey?: string;
  persist?: boolean;
  themeTokens?: ThemeTokenOverrides;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const isAppearance = (value: string): value is Appearance => value === "light" || value === "dark" || value === "system";
const isBrand = (value: string): value is Brand => Object.hasOwn(tokens.brands, value);

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredValue<T extends string>(key: string, fallback: T, allowed: readonly T[]): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(key);
    return allowed.includes(stored as T) ? (stored as T) : fallback;
  } catch {
    return fallback;
  }
}

function getStoredBrand(key: string, fallback: Brand): Brand {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(key);
    return stored && isBrand(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function ThemeProvider({
  children,
  defaultAppearance = "system",
  defaultBrand = "default",
  storageKey = "vds-theme",
  persist = true,
  themeTokens,
}: ThemeProviderProps) {
  const safeDefaultBrand = isBrand(defaultBrand) ? defaultBrand : "default";
  const safeDefaultAppearance = isAppearance(defaultAppearance) ? defaultAppearance : "system";
  const [appearance, setAppearanceState] = useState<Appearance>(() =>
    persist ? getStoredValue(`${storageKey}:appearance`, safeDefaultAppearance, ["light", "dark", "system"] as const) : safeDefaultAppearance,
  );
  const setAppearance = useCallback((nextAppearance: Appearance) => {
    setAppearanceState(isAppearance(nextAppearance) ? nextAppearance : "system");
  }, []);
  const [brand, setBrandState] = useState<Brand>(() =>
    persist ? getStoredBrand(`${storageKey}:brand`, safeDefaultBrand) : safeDefaultBrand,
  );
  const setBrand = useCallback((nextBrand: string) => {
    setBrandState(isBrand(nextBrand) ? nextBrand : "default");
  }, []);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemTheme(media.matches ? "dark" : "light");
    update();
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }
    if (typeof media.addListener !== "function") return;
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  useEffect(() => {
    if (!persist || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(`${storageKey}:appearance`, appearance);
      window.localStorage.setItem(`${storageKey}:brand`, brand);
    } catch {
      // Persistence is optional; the active theme remains functional.
    }
  }, [appearance, brand, persist, storageKey]);

  const resolvedTheme = appearance === "system" ? systemTheme : appearance;
  const value = useMemo(
    () => ({ appearance, resolvedTheme, setAppearance, brand, setBrand }),
    [appearance, resolvedTheme, setAppearance, brand, setBrand],
  );

  const scopedStyle: CSSProperties = {
    ...themeTokens,
    backgroundColor: "var(--vds-color-background)",
    color: "var(--vds-color-foreground)",
  };

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={resolvedTheme} data-brand={brand} style={scopedStyle} className="min-h-screen">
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
