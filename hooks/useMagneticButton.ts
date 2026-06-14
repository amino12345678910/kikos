"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * useMagnetic is a hook that attracts an element toward the mouse cursor when nearby.
 * @param range Distance in pixels within which the attraction triggers.
 * @param strength Multiplier for how strongly the element is pulled (0.0 to 1.0).
 */
export function useMagnetic(range = 70, strength = 0.4) {
  const ref = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Raw coordinate offsets
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Elastic spring properties for high-end organic recovery feel
  const springConfig = { damping: 20, stiffness: 180, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Distance vectors
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < range) {
        // Move element partially toward cursor
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        // Return to resting position
        x.set(0);
        y.set(0);
      }
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [x, y, range, strength, shouldReduceMotion]);

  return {
    ref: ref as any,
    x: shouldReduceMotion ? 0 : springX,
    y: shouldReduceMotion ? 0 : springY,
  };
}

export default useMagnetic;
