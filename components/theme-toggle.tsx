"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const t = useTranslations("controls");
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const stored = window.localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") {
      return stored;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    document.documentElement.classList.toggle("dark", theme === "dark");

    const onSystemThemeChange = () => {
      const persisted = window.localStorage.getItem("theme");
      if (persisted === "dark" || persisted === "light") {
        return;
      }

      const nextTheme: Theme = media.matches ? "dark" : "light";
      setTheme(nextTheme);
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
    };

    media.addEventListener("change", onSystemThemeChange);
    return () => media.removeEventListener("change", onSystemThemeChange);
  }, [theme]);

  const onToggle = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.localStorage.setItem("theme", nextTheme);
  };

  return (
    <button
      type="button"
      onClick={onToggle}
      className="rounded-full border border-black/20 bg-white/70 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-black transition hover:bg-white dark:border-white/20 dark:bg-black/30 dark:text-white dark:hover:bg-black/60"
      aria-label={t("themeToggle")}
      aria-pressed={theme === "dark"}
    >
      {t("themeButton")}
    </button>
  );
}
