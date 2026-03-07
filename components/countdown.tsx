"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

type CountdownProps = {
  targetDate: string;
};

type CountdownState = {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getCountdownState(targetDate: string): CountdownState {
  const total = new Date(targetDate).getTime() - Date.now();
  const safeTotal = Math.max(0, total);

  return {
    total,
    days: Math.floor(safeTotal / (1000 * 60 * 60 * 24)),
    hours: Math.floor((safeTotal / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((safeTotal / (1000 * 60)) % 60),
    seconds: Math.floor((safeTotal / 1000) % 60),
  };
}

export function Countdown({ targetDate }: CountdownProps) {
  const t = useTranslations("countdown");
  const locale = useLocale();
  const [state, setState] = useState<CountdownState>({
    total: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      setState(getCountdownState(targetDate));
    };

    const immediate = setTimeout(update, 0);

    const interval = setInterval(() => {
      update();
    }, 1000);

    return () => {
      clearTimeout(immediate);
      clearInterval(interval);
    };
  }, [targetDate]);

  const launchDate = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
      dateStyle: "full",
      timeStyle: "short",
    });

    return formatter.format(new Date(targetDate));
  }, [locale, targetDate]);

  const units = [
    { key: "days", value: state.days },
    { key: "hours", value: state.hours },
    { key: "minutes", value: state.minutes },
    { key: "seconds", value: state.seconds },
  ];

  return (
    <section className="glass-card rounded-3xl p-5 shadow-[0_30px_80px_rgba(0,0,0,0.18)] sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e4002b]">
        {t("eyebrow")}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {units.map((unit) => (
          <div
            key={unit.key}
            className="rounded-2xl border border-black/10 bg-white/70 px-4 py-5 text-center dark:border-white/15 dark:bg-black/35"
          >
            <p className="text-3xl font-bold tabular-nums sm:text-4xl">
              {String(unit.value).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300">
              {t(`units.${unit.key}`)}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-zinc-700 dark:text-zinc-300">{t("caption")}</p>
      <p
        suppressHydrationWarning
        className="mt-1 text-xs text-zinc-600 dark:text-zinc-400"
      >
        {t("launchLabel")}: {launchDate}
      </p>
      {state.total <= 0 && (
        <p className="mt-4 text-sm font-semibold text-[#e4002b]">{t("complete")}</p>
      )}
    </section>
  );
}
