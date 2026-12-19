"use client";

import { Moon02Icon, Sun01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";

export default function ThemeSwitch({
  className,
  size = 18,
  showLabel = false,
}: {
  className?: string;
  size?: number;
  showLabel?: boolean;
}) {
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      className={className}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}>
      <HugeiconsIcon icon={Moon02Icon} size={size} className="dark:hidden" />
      <HugeiconsIcon icon={Sun01Icon} size={size} className="hidden dark:block" />
      {showLabel && (
        <>
          <span className="dark:hidden">Dark</span>
          <span className="hidden dark:inline">Light</span>
        </>
      )}
    </button>
  );
}
