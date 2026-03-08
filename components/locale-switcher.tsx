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

  const onSwitch = (newLocale: "en" | "ar") => {
    if (!pathname || newLocale === baseLocale) {
      return;
    }

    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div
      className="relative inline-flex items-center rounded-lg bg-gray-100 p-1"
      role="group"
      aria-label={t("languageToggle")}
    >
      {/* EN Button */}
      <button
        type="button"
        onClick={() => onSwitch("en")}
        disabled={isPending}
        className={`relative z-10 min-w-[44px] px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
          baseLocale === "en"
            ? "bg-[#B54548] text-white"
            : "bg-white text-black border border-gray-200"
        }`}
        aria-pressed={baseLocale === "en"}
      >
        EN
      </button>

      {/* AR Button */}
      <button
        type="button"
        onClick={() => onSwitch("ar")}
        disabled={isPending}
        className={`relative z-10 min-w-[44px] px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
          baseLocale === "ar"
            ? "bg-[#B54548] text-white"
            : "bg-white text-black border border-gray-200"
        }`}
        aria-pressed={baseLocale === "ar"}
      >
        AR
      </button>
    </div>
  );
}
