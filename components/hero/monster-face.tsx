"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { Eye } from "@/components/hero/eye";

// Random direction positions for idle animation
const idleDirections = [
  { x: 0, y: -0.8 },    // up
  { x: 0.8, y: 0 },     // right
  { x: 0, y: 0.8 },     // down
  { x: -0.8, y: 0 },    // left
  { x: 0.6, y: -0.6 },  // up-right
  { x: -0.6, y: -0.6 }, // up-left
  { x: 0.6, y: 0.6 },   // down-right
  { x: -0.6, y: 0.6 },  // down-left
  { x: 0, y: 0 },       // center
];

export function MonsterFace() {
  // Shared state for both eyes
  const [idleTarget, setIdleTarget] = useState({ x: 0, y: 0 });
  const [isIdle, setIsIdle] = useState(false);
  
  const lastInteractionRef = useRef<number>(0);
  const idleMoveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const checkIdleIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  // Random idle movement - synchronized for both eyes
  const doIdleMovement = useCallback(() => {
    // Pick random direction
    const direction = idleDirections[Math.floor(Math.random() * idleDirections.length)];
    setIdleTarget({
      x: direction.x,
      y: direction.y,
    });
  }, []);

  // Track mouse movement globally
  useEffect(() => {
    const handleMouseMove = () => {
      lastInteractionRef.current = Date.now();
      if (isIdle) {
        setIsIdle(false);
        setIdleTarget({ x: 0, y: 0 });
        // Cancel any pending idle animations
        if (idleMoveTimeoutRef.current) clearInterval(idleMoveTimeoutRef.current);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleMouseMove);
    window.addEventListener("touchstart", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleMouseMove);
      window.removeEventListener("touchstart", handleMouseMove);
    };
  }, [isIdle]);

  // Check for idle state
  useEffect(() => {
    checkIdleIntervalRef.current = setInterval(() => {
      const timeSinceInteraction = Date.now() - lastInteractionRef.current;
      const shouldBeIdle = timeSinceInteraction > 2000; // 2 seconds
      
      if (shouldBeIdle && !isIdle) {
        setIsIdle(true);
        doIdleMovement();
      }
    }, 100);

    return () => {
      if (checkIdleIntervalRef.current) clearInterval(checkIdleIntervalRef.current);
    };
  }, [doIdleMovement, isIdle]);

  // Keep eyes moving while idle
  useEffect(() => {
    if (!isIdle) {
      if (idleMoveTimeoutRef.current) clearInterval(idleMoveTimeoutRef.current);
      return;
    }

    idleMoveTimeoutRef.current = setInterval(doIdleMovement, 1400);

    return () => {
      if (idleMoveTimeoutRef.current) clearInterval(idleMoveTimeoutRef.current);
    };
  }, [doIdleMovement, isIdle]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (idleMoveTimeoutRef.current) clearInterval(idleMoveTimeoutRef.current);
      if (checkIdleIntervalRef.current) clearInterval(checkIdleIntervalRef.current);
    };
  }, []);

  return (
    <div
      data-reveal
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center"
    >
      {/* Perfect semi-circle: fixed 2:1 ratio + rounded top */}
      <div
        className="relative w-[min(160vw,1400px)] aspect-[2/1] rounded-t-full bg-[#d4f542] sm:w-[min(145vw,1400px)] lg:w-[min(130vw,1450px)]"
        style={{
          boxShadow: "inset 0 10px 40px rgba(0,0,0,0.06)",
        }}
      >
        <div className="absolute left-1/2 top-[30%] flex -translate-x-1/2 items-center gap-2 sm:gap-4 md:gap-6">
          <Eye
            size={96}
            pupilSize={36}
            className="scale-[0.62] sm:scale-[0.8] md:scale-95 lg:scale-100"
            isIdle={isIdle}
            idleTarget={idleTarget}
          />
          <Eye
            size={96}
            pupilSize={36}
            className="scale-[0.62] sm:scale-[0.8] md:scale-95 lg:scale-100"
            isIdle={isIdle}
            idleTarget={idleTarget}
          />
        </div>
      </div>
    </div>
  );
}
