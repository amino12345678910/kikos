"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: Array<{ name: string; href: string }>;
}

/**
 * MobileMenu renders a full-screen overlay navigation panel.
 * Animates a forest-green curtain drop and staggers the menu links.
 * Automatically locks background scroll when open and handles escape key closing.
 */
export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();

  // Handle body scroll locking and escape key listener
  useEffect(() => {
    if (!isOpen) return;

    // Save previous body styles
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Curtain variants (Slide down)
  const curtainVariants = {
    hidden: {
      y: "-100%",
    },
    visible: {
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.75,
        ease: [0.16, 1, 0.3, 1] as const, // Signature ease
      },
    },
    exit: {
      y: "-100%",
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.65,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: shouldReduceMotion ? 0 : 0.1, // Give links time to fade out
      },
    },
  };

  // Stagger wrapper variants
  const linkContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
    exit: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
        staggerDirection: -1,
      },
    },
  };

  // Individual link anim variants
  const linkItemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -15,
      transition: {
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={curtainVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 z-45 bg-forest text-cream flex flex-col justify-between p-8 pt-28 select-none"
        >
          {/* Decorative Background Artwork (African Portrait Vibe / Subtle) */}
          <div className="absolute right-0 bottom-0 w-full max-w-[400px] h-3/5 opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-neon-lemon via-transparent to-transparent" />

          {/* Navigation Links */}
          <motion.nav
            variants={linkContainerVariants}
            className="flex flex-col space-y-6 max-w-lg mx-auto w-full"
          >
            {links.map((link, i) => (
              <motion.div key={i} variants={linkItemVariants}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group relative inline-block text-3xl sm:text-5xl font-serif font-black tracking-tight hover:text-neon-lemon transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-neon-lemon rounded px-2"
                >
                  <span className="relative z-10">{link.name}</span>
                  {/* Wipe animation line */}
                  <span className="absolute left-0 bottom-0 w-full h-[3px] bg-neon-lemon scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          {/* Bottom Details & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.45 }}
            className="max-w-lg mx-auto w-full border-t border-cream/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 z-10"
          >
            <div className="space-y-1 font-sans text-xs sm:text-sm text-cream/70">
              <p className="font-bold text-cream uppercase tracking-wider">Kiko&apos;s Coffee and Co</p>
              <p>64 Avenue d&apos;Afrique, Menzah 5</p>
              <p>Hours: 6:00 AM – 12:00 AM (Midnight)</p>
            </div>

            <Link href="#visit" onClick={onClose} passHref legacyBehavior>
              <MagneticButton className="px-6 py-3.5 bg-terracotta text-cream font-bold text-xs uppercase tracking-widest rounded-full shadow-lg hover:bg-emerald hover:shadow-neon-emerald transition-all duration-300 w-full sm:w-auto">
                Order / Visit
              </MagneticButton>
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
