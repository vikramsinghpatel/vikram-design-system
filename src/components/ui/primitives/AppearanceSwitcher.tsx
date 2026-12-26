import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type Appearance } from "../../../providers/ThemeProvider";

const options: { value: Appearance; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "dark", label: "Dark theme", Icon: Moon },
  { value: "system", label: "Use device theme", Icon: Monitor },
];

export type AppearanceSwitcherProps = {
  className?: string;
  showLabels?: boolean;
};

/** Accessible appearance control. Persistence and system preference are handled by ThemeProvider. */
export function AppearanceSwitcher({ className = "", showLabels = false }: AppearanceSwitcherProps) {
  const { appearance, setAppearance } = useTheme();
  return (
    <div role="group" aria-label="Appearance" className={`inline-flex items-center gap-0.5 rounded-full bg-surface-muted p-1 ${className}`}>
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={appearance === value}
          title={label}
          onClick={() => setAppearance(value)}
          className={`inline-flex min-h-8 items-center justify-center gap-2 rounded-full px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${appearance === value ? "bg-surface text-foreground shadow-sm" : "text-foreground-secondary hover:text-foreground"}`}
        >
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          {showLabels && <span>{label}</span>}
        </button>
      ))}
    </div>
  );
}
