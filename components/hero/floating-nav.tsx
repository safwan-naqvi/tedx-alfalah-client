"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

type FloatingButton = {
  key: "community" | "contact" | "stories" | "quick" | "countdown";
  label?: string;
  href: string;
  desktopPosition: {
    top: string;
    left?: string;
    right?: string;
  };
  tabletPosition?: {
    top: string;
    left?: string;
    right?: string;
  };
  mobilePosition: {
    top: string;
    left?: string;
    right?: string;
  };
  smallMobilePosition?: {
    top: string;
    left?: string;
    right?: string;
  };
  delay: number;
  rotation: number;
  mobileRotation: number;
  driftX: number;
  driftY: number;
  tone: "light" | "dark" | "accent";
  hiddenOnMobile?: boolean;
  hiddenOnSmallMobile?: boolean;
};

type FloatingCross = {
  id: string;
  position: {
    top: string;
    left?: string;
    right?: string;
  };
  tabletPosition?: {
    top: string;
    left?: string;
    right?: string;
  };
  mobilePosition?: {
    top: string;
    left?: string;
    right?: string;
  };
  size: number;
  mobileSize?: number;
  color: "dark" | "accent";
  rotation: number;
  delay: number;
  driftX: number;
  driftY: number;
  hiddenOnMobile?: boolean;
};

const floatingButtons: FloatingButton[] = [
  {
    key: "community",
    label: "Community",
    href: "#about",
    desktopPosition: { top: "45%", left: "9%" },
    tabletPosition: { top: "30%", left: "6%" },
    mobilePosition: { top: "32%", left: "5%" },
    smallMobilePosition: { top: "30%", left: "3%" },
    delay: 0,
    rotation: -10,
    mobileRotation: -5,
    driftX: 5,
    driftY: 8,
    tone: "light",
  },
  {
    key: "contact",
    label: "Event Launch",
    href: "#contact",
    desktopPosition: { top: "26%", left: "8%" },
    tabletPosition: { top: "18%", left: "5%" },
    mobilePosition: { top: "20%", left: "4%" },
    smallMobilePosition: { top: "18%", left: "2%" },
    delay: 0.35,
    rotation: 16,
    mobileRotation: 5,
    driftX: 7,
    driftY: 10,
    tone: "dark",
    hiddenOnSmallMobile: true,
  },
  {
    key: "stories",
    label: "Youth Stories",
    href: "#stories",
    desktopPosition: { top: "24%", right: "19%" },
    tabletPosition: { top: "18%", right: "10%" },
    mobilePosition: { top: "20%", right: "8%" },
    smallMobilePosition: { top: "18%", right: "4%" },
    delay: 0.2,
    rotation: -11,
    mobileRotation: 5,
    driftX: 6,
    driftY: 7,
    tone: "dark",
  },
  {
    key: "quick",
    label: "Register",
    href: "#register",
    desktopPosition: { top: "44%", right: "16%" },
    tabletPosition: { top: "30%", right: "6%" },
    mobilePosition: { top: "32%", right: "5%" },
    smallMobilePosition: { top: "30%", right: "3%" },
    delay: 0.55,
    rotation: 9,
    mobileRotation: -5,
    driftX: 5,
    driftY: 9,
    tone: "light",
  },
  {
    key: "countdown",
    label: "Ideas",
    href: "#countdown",
    desktopPosition: { top: "20%", left: "46%" },
    tabletPosition: { top: "12%", left: "50%" },
    mobilePosition: { top: "14%", left: "50%" },
    smallMobilePosition: { top: "12%", left: "50%" },
    delay: 0.7,
    rotation: 8,
    mobileRotation: 0,
    driftX: 4,
    driftY: 7,
    tone: "accent",
  },
];

const floatingCrosses: FloatingCross[] = [
  {
    id: "left-top-accent",
    position: { top: "24%", left: "14%" },
    tabletPosition: { top: "26%", left: "16%" },
    mobilePosition: { top: "28%", left: "18%" },
    size: 34,
    mobileSize: 22,
    color: "accent",
    rotation: 18,
    delay: 0.15,
    driftX: 8,
    driftY: 11,
  },
  {
    id: "left-mid-dark",
    position: { top: "38%", left: "3%" },
    mobilePosition: { top: "15%", left: "5%" },
    size: 34,
    mobileSize: 20,
    color: "dark",
    rotation: -12,
    delay: 0.65,
    driftX: 5,
    driftY: 9,
  },
  {
    id: "right-top-dark",
    position: { top: "15%", right: "7%" },
    tabletPosition: { top: "24%", right: "3%" },
    mobilePosition: { top: "10%", right: "10%" },
    size: 38,
    mobileSize: 24,
    color: "dark",
    rotation: 5,
    delay: 0.35,
    driftX: 8,
    driftY: 10,
  },
  {
    id: "right-mid-accent",
    position: { top: "31%", right: "13%" },
    mobilePosition: { top: "45%", right: "5%" },
    size: 38,
    mobileSize: 22,
    color: "accent",
    rotation: -16,
    delay: 0.85,
    driftX: 7,
    driftY: 10,
  },
  {
    id: "right-bottom-dark",
    position: { top: "57%", right: "1%" },
    mobilePosition: { top: "75%", right: "8%" },
    size: 38,
    mobileSize: 20,
    color: "dark",
    rotation: 12,
    delay: 1.05,
    driftX: 6,
    driftY: 8,
  },
];

const toneClasses: Record<FloatingButton["tone"], string> = {
  light: "bg-white text-black",
  dark: "bg-[#524447] text-white",
  accent: "bg-[#eb0028] text-white",
};

const crossClasses: Record<FloatingCross["color"], string> = {
  dark: "text-[#2f2f2f] dark:text-zinc-400",
  accent: "text-[#ff2a2a] dark:text-[#ff5252]",
};

function FloatingButtonComponent({
  button,
  isMobile,
  isTablet,
  isSmallMobile,
  prefersReducedMotion,
  t,
}: {
  button: FloatingButton;
  isMobile: boolean;
  isTablet: boolean;
  isSmallMobile: boolean;
  prefersReducedMotion: boolean | null;
  t: (key: string) => string;
}) {
  // Determine which position to use
  let position = button.desktopPosition;
  if (isSmallMobile && button.smallMobilePosition) {
    position = button.smallMobilePosition;
  } else if (isMobile) {
    position = button.mobilePosition;
  } else if (isTablet && button.tabletPosition) {
    position = button.tabletPosition;
  }
  
  const rotation = isMobile ? button.mobileRotation : button.rotation;
  const isCentered = (isMobile || isTablet) && button.key === "countdown";

  // Check if should be hidden
  if (button.hiddenOnMobile && isMobile) return null;
  if (button.hiddenOnSmallMobile && isSmallMobile) return null;

  return (
    <motion.span
      className={`pointer-events-auto absolute rounded-full border border-black/80 px-2 py-1 text-[10px] font-light font-sans tracking-tight text-black shadow-[0_2px_0_rgba(0,0,0,0.3)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black xs:text-xs xs:px-2.5 xs:py-1.5 sm:text-sm sm:leading-none sm:px-3 md:text-base md:px-3.5 lg:text-lg lg:px-4 ${toneClasses[button.tone]} dark:border-white/20 dark:shadow-none ${
        isCentered ? "-translate-x-1/2" : ""
      }`}
      style={position}
      initial={{ rotate: rotation }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              x: isCentered ? [-50, -50 + button.driftX, -50 - button.driftX * 0.5, -50] : [0, button.driftX, -button.driftX * 0.5, 0],
              y: [0, -button.driftY, button.driftY * 0.55, 0],
              rotate: [rotation, rotation + 2, rotation - 1.5, rotation],
            }
      }
      transition={{
        duration: 4.6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: button.delay,
      }}
      whileHover={{ scale: 1.08 }}
    >
      {button.label ?? t(button.key)}
    </motion.span>
  );
}

function FloatingCrossComponent({
  cross,
  isMobile,
  isTablet,
  prefersReducedMotion,
}: {
  cross: FloatingCross;
  isMobile: boolean;
  isTablet: boolean;
  prefersReducedMotion: boolean | null;
}) {
  let position = cross.position;
  if (isMobile && cross.mobilePosition) {
    position = cross.mobilePosition;
  } else if (isTablet && cross.tabletPosition) {
    position = cross.tabletPosition;
  }
  
  const size = (isMobile && cross.mobileSize) ? cross.mobileSize : cross.size;

  if (cross.hiddenOnMobile && (isMobile || isTablet)) return null;

  return (
    <motion.div
      className="absolute"
      style={position}
      initial={{ rotate: cross.rotation }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              x: [0, cross.driftX, -cross.driftX * 0.35, 0],
              y: [0, -cross.driftY, cross.driftY * 0.45, 0],
              rotate: [cross.rotation, cross.rotation + 7, cross.rotation - 5, cross.rotation],
            }
      }
      transition={{
        duration: 5.2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: cross.delay,
      }}
    >
      <div
        className={`relative ${crossClasses[cross.color]}`}
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        <span className="absolute left-1/2 top-1/2 h-[2.4px] w-full -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full bg-current" />
        <span className="absolute left-1/2 top-1/2 h-[2.4px] w-full -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
      </div>
    </motion.div>
  );
}

export function FloatingNav() {
  const prefersReducedMotion = useReducedMotion();
  const t = useTranslations("floatingNav");

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {/* Desktop crosses - md and up */}
      {floatingCrosses.map((cross) => (
        <div key={cross.id} className="hidden md:block">
          <FloatingCrossComponent
            cross={cross}
            isMobile={false}
            isTablet={false}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      ))}

      {/* Tablet crosses - sm only */}
      {floatingCrosses.map((cross) => (
        <div key={`tablet-${cross.id}`} className="hidden sm:block md:hidden">
          <FloatingCrossComponent
            cross={cross}
            isMobile={false}
            isTablet={true}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      ))}

      {/* Desktop buttons - lg and up */}
      {floatingButtons.map((button) => (
        <div key={`desktop-${button.key}`} className="hidden lg:block">
          <FloatingButtonComponent
            button={button}
            isMobile={false}
            isTablet={false}
            isSmallMobile={false}
            prefersReducedMotion={prefersReducedMotion}
            t={t}
          />
        </div>
      ))}

      {/* Tablet buttons - sm and md - HIDDEN as per request */}
      {/* Mobile buttons - below sm - HIDDEN as per request */}
    </div>
  );
}
