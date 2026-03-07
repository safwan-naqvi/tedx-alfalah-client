"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { FloatingNav } from "@/components/hero/floating-nav";
import { HeroText } from "@/components/hero/hero-text";
import { MonsterFace } from "@/components/hero/monster-face";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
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
      <header className="relative z-30 flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Left side - Language Switcher */}
        <div className="flex items-center">
          <LocaleSwitcher />
        </div>

        {/* Center - Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-10 w-32 sm:h-12 sm:w-40">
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
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[calc(100svh-5rem)] min-h-[480px] overflow-hidden px-6 sm:h-[calc(100svh-5.5rem)] sm:min-h-[560px] sm:px-10 lg:px-16">
        <div className="relative mx-auto h-full w-full max-w-7xl">
          {/* Floating Navigation Buttons */}
          <FloatingNav />
          
          {/* Hero Headline - Positioned above the monster */}
          <HeroText />
          
          {/* Monster Face with Eyes */}
          <MonsterFace />
        </div>
      </section>

      {/* Description Section */}
      <section className="bg-[#d4f542] px-6 py-12 sm:px-10 lg:px-16">
        <div data-reveal className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20">
                <ArrowDown className="h-4 w-4 text-black" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-black/60">{tNav("contact")}</p>
                <p className="text-sm text-black/80">marhaba@tedxalfalahyouth.com</p>
              </div>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-black/85 sm:text-xl" style={{ fontFamily: 'var(--font-serif), serif' }}>
                {tHero("description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#d4f542] px-6 pb-8 pt-6 text-sm text-black/60 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl border-t border-black/10 pt-5">
          <p className="font-medium text-black/80">{tFooter("eventName")}</p>
          <p className="mt-1 text-xs">{tFooter("note")}</p>
        </div>
      </footer>
    </div>
  );
}

