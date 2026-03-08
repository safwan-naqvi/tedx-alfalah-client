"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { Eye } from "@/components/hero/eye";
import type { Position } from "@/types";


const idleDirections: Position[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];

const IDLE_AFTER_MS = 1800;
const IDLE_MOVE_EVERY_MS = 1250;

function pickIdleDirection(previous: Position): Position {
  const candidates = idleDirections.filter(
    (direction) => direction.x !== previous.x || direction.y !== previous.y
  );
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function MonsterFace() {
  const [idleTarget, setIdleTarget] = useState<Position>({ x: 0, y: -1 });
  const [isIdle, setIsIdle] = useState(true);

  const lastInteractionRef = useRef(0);
  const idleMoveIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idleCheckIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  const stopIdleAnimation = useCallback(() => {
    if (idleMoveIntervalRef.current !== null) {
      clearInterval(idleMoveIntervalRef.current);
      idleMoveIntervalRef.current = null;
    }
  }, []);

  const startIdleAnimation = useCallback(() => {
    stopIdleAnimation();
    idleMoveIntervalRef.current = setInterval(() => {
      setIdleTarget((previous) => pickIdleDirection(previous));
    }, IDLE_MOVE_EVERY_MS);
  }, [stopIdleAnimation]);

  useEffect(() => {
    const onInteraction = () => {
      lastInteractionRef.current = Date.now();
      if (isIdle) {
        setIsIdle(false);
        setIdleTarget({ x: 0, y: 0 });
        stopIdleAnimation();
      }
    };

    window.addEventListener("mousemove", onInteraction, { passive: true });
    window.addEventListener("touchstart", onInteraction, { passive: true });
    window.addEventListener("pointerdown", onInteraction, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onInteraction);
      window.removeEventListener("touchstart", onInteraction);
      window.removeEventListener("pointerdown", onInteraction);
    };
  }, [isIdle, stopIdleAnimation]);

  useEffect(() => {
    idleCheckIntervalRef.current = setInterval(() => {
      const timeSinceInteraction = Date.now() - lastInteractionRef.current;
      if (timeSinceInteraction > IDLE_AFTER_MS) {
        setIsIdle(true);
      }
    }, 250);

    return () => {
      if (idleCheckIntervalRef.current !== null) {
        clearInterval(idleCheckIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isIdle) {
      startIdleAnimation();
    } else {
      stopIdleAnimation();
    }

    return stopIdleAnimation;
  }, [isIdle, startIdleAnimation, stopIdleAnimation]);

  return (
    <div
      data-reveal
      className="pointer-events-none relative h-[30vh] mt-75! z-10 mt-auto flex justify-center md:mt-86! md:h-[35vh] lg:h-[65vh] lg:w-full lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 rounded-full!"
    >
      <div
        className="relative aspect-[2/1] w-[190vw] rounded-t-full bg-[#eb0028] dark:bg-[#c3002a] translate-y-1/12 lg:translate-y-0"
        style={{
          boxShadow: "inset 0 10px 36px rgba(0,0,0,0.08)",
        }}
      >
        <div className="absolute left-1/2 top-[10%] xs:top-[20%] sm:top-[20%] lg:top-[35%] flex -translate-x-1/2 items-center gap-2 xs:gap-4 sm:gap-10 md:gap-20">
          <Eye
            size={126}
            pupilSize={42}
            className="scale-[0.6] xs:scale-[0.65] sm:scale-[0.76] md:scale-[0.92] lg:scale-100"
            isIdle={isIdle}
            idleTarget={idleTarget}
          />
          <Eye
            size={126}
            pupilSize={42}
            className="scale-[0.6] xs:scale-[0.65] sm:scale-[0.76] md:scale-[0.92] lg:scale-100"
            isIdle={isIdle}
            idleTarget={idleTarget}
          />
        </div>
      </div>
    </div>
  );
}
