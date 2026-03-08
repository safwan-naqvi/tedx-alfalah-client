"use client";

import { useEffect, useRef, useState } from "react";
import type { MousePosition } from "@/types";

const defaultPosition: MousePosition = {
  x: 0,
  y: 0,
  normalizedX: 0,
  normalizedY: 0,
};

export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>(defaultPosition);
  const frameRef = useRef<number | null>(null);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const flush = () => {
      frameRef.current = null;

      if (!pendingRef.current) {
        return;
      }

      const { x, y } = pendingRef.current;
      const centerX = window.innerWidth / 2 || 1;
      const centerY = window.innerHeight / 2 || 1;

      setPosition({
        x,
        y,
        normalizedX: (x - centerX) / centerX,
        normalizedY: (y - centerY) / centerY,
      });
    };

    const onMouseMove = (event: MouseEvent) => {
      pendingRef.current = { x: event.clientX, y: event.clientY };

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return position;
}
