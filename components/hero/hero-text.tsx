"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

function Cross({ className, size = 24, color = "accent", delay = 0 }: { className?: string; size?: number; color?: "dark" | "accent"; delay?: number }) {
  const colorClass = color === "accent" ? "text-[#eb0028] dark:text-[#ff5252]" : "text-[#2f2f2f] dark:text-zinc-400";
  
  return (
    <motion.div
      className={`absolute ${className} ${colorClass}`}
      initial={{ rotate: 45, opacity: 0 }}
      animate={{ 
        opacity: 1,
        rotate: [45, 52, 38, 45],
        scale: [1, 1.1, 0.95, 1],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay },
        scale: { duration: 5.2, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <span className="absolute left-1/2 top-1/2 h-[2.4px] w-full -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full bg-current" />
        <span className="absolute left-1/2 top-1/2 h-[2.4px] w-full -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
      </div>
    </motion.div>
  );
}

export function HeroText() {
  const t = useTranslations("hero");
  const tMonster = useTranslations("monster");
 
  return (
    <section
      data-reveal
      className="pointer-events-none absolute inset-x-0 -top-[20%] md:-top-[10%] lg:top-[24.5%] z-20 mx-auto w-full px-4 text-center"
      style={{ fontFamily: 'var(--font-serif), Georgia, serif' }}
    >
      <div className="relative mx-auto w-full max-w-[331px] sm:max-w-[380px] lg:max-w-[570px]">
        <Cross className="lg:hidden -left-5 top-1" size={16} color="dark" delay={0.1} />
        <Cross className="lg:hidden -right-3 top-4" size={20} color="dark" delay={0.3} />
        <Cross className="lg:hidden left-3 top-[4.35rem]" size={18} delay={0.5} />
        <Cross className="lg:hidden right-8 top-[8.35rem]" size={18} color="dark" delay={0.7} />
        <h1 className="leading-[1.1] tracking-[-0.01em]">
          <span className="block text-[clamp(2.2rem,9.2vw,2.7rem)] font-medium text-black dark:text-zinc-100 lg:text-[6rem]">
            {t("line1")}
          </span>
          <span className="-mt-1 block text-[clamp(2.2rem,9.2vw,2.7rem)] font-medium text-black dark:text-zinc-100 lg:-mt-2 lg:text-[5rem] lg:text-white">
            {t("line2")}
          </span>
        </h1>
        <p className="mx-auto mt-2 w-full text-center font-sans text-[0.93rem] font-light leading-[1.3] tracking-[-0.02em] text-black dark:text-zinc-100 lg:mt-4 lg:text-[1.25rem] lg:text-white">
          {tMonster("caption")}
        </p>
      </div>
    </section>
  );
}
