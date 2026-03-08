"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useMousePosition } from "@/components/hooks/use-mouse-position";
import type { EyeProps, Position } from "@/types";

function lerp(start: number, end: number, amount: number) {
  return start + (end - start) * amount;
}

function calculatePupilPosition(
  mouseX: number,
  mouseY: number,
  eyeCenterX: number,
  eyeCenterY: number,
  maxRadius: number
): Position {
  const dx = mouseX - eyeCenterX;
  const dy = mouseY - eyeCenterY;
  const angle = Math.atan2(dy, dx);
  const distance = Math.min(Math.sqrt(dx * dx + dy * dy), maxRadius);

  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
  };
}

// Extended props for synchronized animation
interface SynchronizedEyeProps extends EyeProps {
  isIdle: boolean;
  idleTarget: { x: number; y: number };
}

export function Eye({
  size = 100,
  pupilSize = 40,
  className,
  trackingRadius,
  isIdle,
  idleTarget,
}: SynchronizedEyeProps) {
  const { x, y } = useMousePosition();
  const eyeRef = useRef<HTMLDivElement>(null);
  const pupilRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<Position>({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const radius = useMemo(
    () => trackingRadius ?? Math.max(8, size / 2 - pupilSize / 2 - 10),
    [pupilSize, size, trackingRadius]
  );

  // Track mouse position
  useEffect(() => {
    mouseRef.current = { x, y };
  }, [x, y]);

  // Handle reduced motion preference
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(media.matches);

    onChange();
    media.addEventListener("change", onChange);

    return () => media.removeEventListener("change", onChange);
  }, []);

  // Main animation loop
  useEffect(() => {
    const eyeNode = eyeRef.current;
    const pupilNode = pupilRef.current;

    if (!eyeNode || !pupilNode) {
      return;
    }

    if (reducedMotion) {
      pupilNode.style.transform = "translate3d(0px, 0px, 0px)";
      return;
    }

    let frameId = 0;
    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      const rect = eyeNode.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      let targetX: number;
      let targetY: number;
      
      if (isIdle) {
        // Use synchronized idle target
        targetX = idleTarget.x * radius * 0.7;
        targetY = idleTarget.y * radius * 0.7;
      } else {
        // Track mouse
        const target = calculatePupilPosition(
          mouseRef.current.x,
          mouseRef.current.y,
          centerX,
          centerY,
          radius
        );
        targetX = target.x;
        targetY = target.y;
      }

      const smoothing = isIdle ? 0.12 : 0.16;
      currentX = lerp(currentX, targetX, smoothing);
      currentY = lerp(currentY, targetY, smoothing);
      pupilNode.style.transform = `translate3d(${currentX}px, ${currentY}px, 0px)`;

      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [radius, reducedMotion, isIdle, idleTarget]);

  return (
    <div
      ref={eyeRef}
      className={`relative overflow-hidden rounded-full bg-white shadow-[inset_0_4px_20px_rgba(0,0,0,0.08)] ${className}`}
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
      }}
    >
      {/* Pupil - Perfect Circle, centered with translate */}
      <div
        ref={pupilRef}
        className="absolute left-1/2 top-1/2 rounded-full bg-[#2f3134]"
        style={{
          width: `${pupilSize}px`,
          height: `${pupilSize}px`,
          marginLeft: `${-pupilSize / 2}px`,
          marginTop: `${-pupilSize / 2}px`,
          willChange: "transform",
        }}
      >
        <span className="absolute right-[22%] top-[22%] h-[16%] w-[16%] rounded-full bg-white/85" />
      </div>
    </div>
  );
}
