"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LocaleSwitcher() {
  const t = useTranslations("controls");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const baseLocale = locale.startsWith("ar") ? "ar" : "en";
  const nextLocale = baseLocale === "en" ? "ar" : "en";
  const nextLabel = baseLocale === "en" ? t("labels.ar") : t("labels.en");

  const onSwitch = () => {
    if (!pathname) {
      return;
    }

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <button
      type="button"
      onClick={onSwitch}
      disabled={isPending}
      className="rounded-full border border-black/20 bg-white/70 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-black transition hover:bg-white dark:border-white/20 dark:bg-black/30 dark:text-white dark:hover:bg-black/60"
      aria-label={t("languageToggle")}
    >
      {nextLabel}
    </button>
  );
}
