"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * CustomCursor component renders a fluid blended mouse pointer.
 * Scales up on hoverable elements (a, button, input) and supports a 'data-cursor-text' attribute.
 * Uses CSS mix-blend-mode: difference to react to underlying colors.
 */
export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const shouldReduceMotion = useReducedMotion();

  // Core coordinates of mouse position
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring configurations for smooth physical-feeling lag
  const springConfig = { damping: 35, stiffness: 350, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (shouldReduceMotion) return;

    // Track mouse position
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Attach listeners to interactive elements
    const attachHoverListeners = () => {
      const targets = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .hover-target'
      );

      const onEnter = (e: Event) => {
        setIsHovered(true);
        const target = e.currentTarget as HTMLElement;
        const text = target.getAttribute("data-cursor-text");
        if (text) setCursorText(text);
      };

      const onLeave = () => {
        setIsHovered(false);
        setCursorText("");
      };

      targets.forEach((target) => {
        target.addEventListener("mouseenter", onEnter);
        target.addEventListener("mouseleave", onLeave);
      });

      return () => {
        targets.forEach((target) => {
          target.removeEventListener("mouseenter", onEnter);
          target.removeEventListener("mouseleave", onLeave);
        });
      };
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    let cleanupHovers = attachHoverListeners();

    // DOM Mutation Observer to re-apply hover listeners on dynamic page updates
    const observer = new MutationObserver(() => {
      cleanupHovers();
      cleanupHovers = attachHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cleanupHovers();
      observer.disconnect();
    };
  }, [cursorX, cursorY, isVisible, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      className="custom-cursor fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-center overflow-hidden bg-[#F4ECDD]"
      style={{
        left: cursorXSpring,
        top: cursorYSpring,
        width: isHovered ? (cursorText ? 80 : 50) : 20,
        height: isHovered ? (cursorText ? 80 : 50) : 20,
        opacity: isVisible ? 1 : 0,
      }}
      animate={{
        scale: isHovered ? 1.15 : 1,
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
    >
      {cursorText && (
        <span className="text-[10px] text-[#14110D] font-bold uppercase tracking-widest select-none animate-fade-in px-1">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}

export default CustomCursor;
