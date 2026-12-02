"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getTheme, setTheme, subscribeTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  // `null` on the server and during hydration, so the markup always matches.
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => null);
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-colors hover:bg-bg-alt",
        className,
      )}
    >
      {theme === "dark" ? (
        <Sun aria-hidden className="size-5" />
      ) : (
        <Moon aria-hidden className={cn("size-5", theme === null && "opacity-0")} />
      )}
    </button>
  );
}
