"use client";

import React, { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagneticButton";

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  range?: number;
  strength?: number;
}

/**
 * MagneticButton wraps a motion.button with elastic attraction physics.
 * Pulls toward the mouse when the cursor enters its proximity.
 */
export function MagneticButton({
  children,
  range = 80,
  strength = 0.45,
  className = "",
  ...props
}: MagneticButtonProps) {
  const { ref, x, y } = useMagnetic(range, strength);

  return (
    <motion.button
      ref={ref as any}
      style={{ x, y, ...props.style }}
      className={`relative inline-flex items-center justify-center outline-none select-none transition-shadow ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default MagneticButton;
