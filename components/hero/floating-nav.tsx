"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { FloatingButtonProps } from "@/types";

type FloatingButton = FloatingButtonProps & {
  key: "community" | "contact" | "stories" | "quick" | "countdown";
  hiddenOnMobile?: boolean;
  rotation?: number;
};

const floatingButtons: FloatingButton[] = [
  {
    key: "community",
    label: "",
    href: "#about",
    position: { top: "5%", left: "3%" },
    delay: 0,
    rotation: -8,
  },
  {
    key: "contact",
    label: "",
    href: "#contact",
    position: { top: "2%", right: "5%" },
    delay: 0.15,
    rotation: 6,
  },
  {
    key: "stories",
    label: "",
    href: "#stories",
    position: { top: "8%", right: "20%" },
    delay: 0.3,
    rotation: -3,
    hiddenOnMobile: true,
  },
  {
    key: "countdown",
    label: "",
    href: "#countdown",
    position: { top: "18%", right: "8%" },
    delay: 0.45,
    rotation: 4,
    hiddenOnMobile: true,
  },
  {
    key: "quick",
    label: "",
    href: "#register",
    position: { top: "12%", left: "42%" },
    delay: 0.6,
    variant: "filled",
    rotation: -2,
  },
  {
    key: "contact",
    label: "",
    href: "#contact",
    position: { top: "20%", left: "8%" },
    delay: 0.75,
    rotation: 5,
    hiddenOnMobile: true,
  },
];

export function FloatingNav() {
  const prefersReducedMotion = useReducedMotion();
  const t = useTranslations("floatingNav");

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {floatingButtons.map((button, index) => {
        const className =
          button.variant === "filled"
            ? "bg-[#d4f542] text-black border-2 border-[#d4f542]"
            : "bg-transparent text-black border-2 border-[#d4f542]";

        return (
          <motion.a
            key={`${button.key}-${index}`}
            href={button.href}
            className={`pointer-events-auto absolute rounded-full px-5 py-2 text-[10px] font-bold tracking-[0.12em] transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-xs ${className} ${
              button.hiddenOnMobile ? "hidden md:block" : ""
            }`}
            style={{
              ...button.position,
              transform: `rotate(${button.rotation}deg)`,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : { 
                    translateY: [0, -8, 0],
                    rotate: [button.rotation ?? 0, (button.rotation ?? 0) + 2, button.rotation ?? 0],
                  }
            }
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: button.delay ?? 0,
            }}
            whileHover={{ scale: 1.1 }}
          >
            {t(button.key)}
          </motion.a>
        );
      })}
    </div>
  );
}
