"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

function parseTargetDate(value: string): Date {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return new Date("2026-11-21T19:00:00+04:00");
  return parsed;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function CountdownSection() {
  const t = useTranslations("countdown");
  const targetDate = useMemo(() => parseTargetDate(t("targetDate")), [t]);

  const [diff, setDiff] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const total = Math.max(0, targetDate.getTime() - now.getTime());
      if (total <= 0) {
        setDiff({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const s = Math.floor((total / 1000) % 60);
      const m = Math.floor((total / (1000 * 60)) % 60);
      const h = Math.floor((total / (1000 * 60 * 60)) % 24);
      const d = Math.floor(total / (1000 * 60 * 60 * 24));
      setDiff({ days: d, hours: h, minutes: m, seconds: s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const isComplete = diff.days === 0 && diff.hours === 0 && diff.minutes === 0 && diff.seconds === 0 && mounted;

  return (
    <section
      aria-label={t("launchLabel")}
      className="relative flex w-full flex-col items-center justify-between gap-12 px-4 py-16 text-white sm:px-8 lg:flex-row lg:px-12 lg:py-24 max-w-7xl mx-auto"
    >
      {/* Left Text Content */}
      <div className="flex flex-col items-center text-center lg:items-start lg:text-left max-w-2xl">
        <h2
          data-reveal
          className="mb-2 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[2.5rem] xl:text-5xl"
          style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          Stick Around the Block.
        </h2>
        <p
          data-reveal
          className="text-lg font-light opacity-90 sm:text-xl lg:text-2xl font-sans"
        >
          Big ideas are coming to the neighbourhood.
        </p>
      </div>

      {/* Right Countdown Content */}
      <div
        data-reveal
        className="flex items-start gap-8 sm:gap-12 lg:gap-16"
        style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
      >
        {!mounted ? (
          <span className="text-sm uppercase tracking-widest opacity-90">{t("launchLoading")}</span>
        ) : isComplete ? (
          <span
            className="text-xl font-semibold uppercase tracking-wider sm:text-2xl"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            {t("complete")}
          </span>
        ) : (
          <>
            <CountdownBlock value={diff.days} label={t("units.days")} />
            <CountdownBlock value={diff.hours} label={t("units.hours")} />
            <CountdownBlock value={diff.minutes} label="Min" />
            <CountdownBlock value={diff.seconds} label="Sec" />
          </>
        )}
      </div>
    </section>
  );
}

function CountdownBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="relative flex flex-col items-center">
      <span
        className="text-6xl font-normal tracking-tight sm:text-7xl lg:text-8xl"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </span>
      <span 
        className="absolute -right-4 -top-2 text-sm font-medium italic sm:text-base lg:text-lg lg:-right-6 lg:-top-3"
        style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
      >
        {label}
      </span>
    </div>
  );
}
