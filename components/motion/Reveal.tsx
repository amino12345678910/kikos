"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  width?: "fit-content" | "100%" | "auto";
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Reusable Reveal component that fades and slides up content as it enters the viewport.
 * Automatically disables motion offsets when prefers-reduced-motion is active.
 */
export function Reveal({
  children,
  width = "auto",
  delay = 0.1,
  duration = 0.8,
  yOffset = 30,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Triggers once when 15% of the element enters the viewport
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      style={{ width, position: "relative" }}
      className={className}
    >
      <motion.div
        variants={{
          hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : yOffset,
          },
          visible: {
            opacity: 1,
            y: 0,
          },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{
          duration: duration,
          delay: delay,
          ease: [0.16, 1, 0.3, 1], // Signature cubic-bezier easing
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
export default Reveal;
