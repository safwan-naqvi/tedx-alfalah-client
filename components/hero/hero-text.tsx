"use client";

import { useTranslations } from "next-intl";

export function HeroText() {
  const t = useTranslations("hero");

  return (
    <section
      data-reveal
      className="relative z-20 mx-auto pt-8 text-center"
      style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
    >
      <h1 className="mx-auto max-w-4xl text-[clamp(2.8rem,10vw,7rem)] leading-[0.95] tracking-tight text-black dark:text-white">
        <span className="block font-normal">{t("line1")}</span>
        <span className="relative inline-block">
          <span className="font-semibold">{t("line2")}</span>
          <span className="absolute -right-4 -top-2 inline-block -rotate-6 rounded-full bg-[#d4f542] px-3 py-1 text-xs font-bold tracking-wider text-black shadow-sm sm:-right-8 sm:-top-4 sm:px-4 sm:text-sm">
            TEDx
          </span>
        </span>
        <span className="block font-normal">{t("line3")}</span>
      </h1>
    </section>
  );
}
