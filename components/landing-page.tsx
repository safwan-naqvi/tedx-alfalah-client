"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { CountdownSection } from "@/components/countdown/countdown-section";
import { FloatingNav } from "@/components/hero/floating-nav";
import { HeroText } from "@/components/hero/hero-text";
import { MonsterFace } from "@/components/hero/monster-face";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ModeToggle } from "@/components/mode-toggle";
import { ArrowDown } from "lucide-react";

export function LandingPage() {
  const tHero = useTranslations("hero");
  const tFooter = useTranslations("footer");
  const tNav = useTranslations("floatingNav");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-hidden bg-[#faf9f6] dark:bg-[#0a0a0a]">
      {/* Header with centered logo */}
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-3 py-3 xs:px-4 xs:py-4 sm:px-6 lg:px-8">
        {/* Left side - Language Switcher */}
        <div className="flex items-center">
          <LocaleSwitcher />
        </div>

        {/* Center - Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-8 w-28 xs:h-9 xs:w-32 sm:h-14 sm:w-52">
            {/* Light mode logo */}
            <Image
              src="/logo-black.png"
              alt="Logo"
              fill
              className="object-contain dark:hidden"
              priority
            />
            {/* Dark mode logo */}
            <Image
              src="/logo-white.png"
              alt="Logo"
              fill
              className="hidden object-contain dark:block"
              priority
            />
          </div>
        </div>

        {/* Right side - Theme Toggle */}
        <div className="flex items-center">
          <ModeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative isolate bg-blue-400! h-[75vh] overflow-hidden sm:h-[80vh] lg:h-screen">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_40%,rgba(235,0,40,0.13),transparent_35%),radial-gradient(circle_at_86%_16%,rgba(229,223,193,0.78),transparent_42%),linear-gradient(180deg,#f4f4f2_0%,#eceae7_100%)] dark:bg-[radial-gradient(circle_at_8%_40%,rgba(255,67,108,0.2),transparent_35%),radial-gradient(circle_at_86%_16%,rgba(97,88,61,0.34),transparent_42%),linear-gradient(180deg,#171717_0%,#101010_100%)]"
        />
        <div className="relative mx-auto h-full! w-full max-w-7xl px-4 sm:px-8 lg:px-12">
          {/* Floating Navigation Buttons */}
          <FloatingNav />
          <MonsterFace />
          <HeroText />
        </div>
      </section>

      {/* Countdown — main conversion element */}
      <div className="relative bg-[#eb0028] dark:bg-[#c3002a]">
        <CountdownSection />
      </div>

      {/* Description Section */}
      <section className="mt-20 bg-[#d4f542] px-4 py-16 xs:px-6 xs:py-20 sm:px-10 lg:px-16">
        <div data-reveal className="mx-auto max-w-6xl">
          <div className="grid gap-6 xs:gap-8 md:grid-cols-2">
            <div className="flex items-start gap-3 xs:gap-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/20 xs:h-10 xs:w-10">
                <ArrowDown className="h-3.5 w-3.5 text-black xs:h-4 xs:w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-black/60 xs:text-xs">{tNav("contact")}</p>
                <p className="text-xs text-black/80 xs:text-sm">marhaba@tedxalfalahyouth.com</p>
              </div>
            </div>
            <div>
              <p className="text-base leading-relaxed text-black/85 xs:text-lg sm:text-xl" style={{ fontFamily: 'var(--font-serif), serif' }}>
                {tHero("description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#d4f542] px-4 pb-8 pt-6 text-sm text-black/60 xs:px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl border-t border-black/10 pt-5">
          <p className="font-medium text-black/80">{tFooter("eventName")}</p>
          <p className="mt-1 text-xs">{tFooter("note")}</p>
        </div>
      </footer>
    </div>
  );
}
