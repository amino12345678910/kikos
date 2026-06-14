"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Story", href: "#story" },
  { name: "Menu", href: "#menu" },
  { name: "Vibe", href: "#vibe" },
  { name: "Events", href: "#events" },
  { name: "Visit", href: "#visit" },
];

/**
 * Navbar component renders Kiko's sticky header.
 * morphs on scroll, contains animated steam logo, magnetic links,
 * and handles mobile curtain overlay toggling.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  // Scroll detection to morph navbar from transparent to glassmorphic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check in case page was reloaded already scrolled down
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out select-none ${
          isScrolled
            ? "py-4 bg-[#F4ECDD]/85 backdrop-blur-md border-b border-[#0F3D2E]/10 shadow-sm"
            : "py-6 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex justify-between items-center">
          
          {/* Logo Mark (Subtle steam animation on hover) */}
          <Link
            href="/"
            aria-label="Kiko's Coffee and Co Home"
            className="group/logo flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-emerald rounded-lg"
          >
            {/* Inline Vector SVG Logo */}
            <svg
              width="42"
              height="42"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 transition-transform duration-300 group-hover/logo:scale-105"
            >
              {/* Steaming paths - CSS keyframes animate these on logo hover */}
              <path
                d="M38 28C38 28 41 23 39 18C37 13 40 10 40 10"
                stroke="#E2682B"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="steam-line steam-line-1"
              />
              <path
                d="M48 27C48 27 51 21 49 16C47 11 50 8 50 8"
                stroke="#E2682B"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="steam-line steam-line-2"
              />
              <path
                d="M58 29C58 29 61 24 59 19C57 14 60 11 60 11"
                stroke="#E2682B"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="steam-line steam-line-3"
              />

              {/* Coffee Cup Bowl */}
              <path
                d="M25 45C25 35 75 35 75 45C75 58 65 68 50 68C35 68 25 58 25 45Z"
                fill="#0F3D2E"
              />

              {/* Green Leaf Accent */}
              <path
                d="M72 48C80 44 85 49 85 54C85 59 79 60 75 57L72 48Z"
                fill="#1B6B4C"
              />

              {/* Orange Dot Logo Highlight (Terracotta) */}
              <circle cx="50" cy="53" r="4.5" fill="#E2682B" />

              {/* Coffee Saucer Plate */}
              <path
                d="M20 74C20 74 30 79 50 79C70 79 80 74 80 74C80 74 72 79 50 79C28 79 20 74 20 74Z"
                fill="#0F3D2E"
                stroke="#0F3D2E"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* Editorial Logotype */}
            <span className="font-serif font-black tracking-tight text-xl text-forest flex flex-col leading-none">
              Kiko&apos;s
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-emerald mt-0.5">
                Coffee & Co
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Desktop Navigation" className="hidden md:flex items-center space-y-0 space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <MagneticButton
                  key={link.name}
                  range={35}
                  strength={0.3}
                  className="px-4 py-2"
                >
                  <Link
                    href={link.href}
                    className={`relative py-1 text-sm font-bold tracking-wider uppercase transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-emerald rounded px-1.5 ${
                      isActive ? "text-emerald" : "text-forest hover:text-emerald"
                    }`}
                  >
                    <span>{link.name}</span>
                    {/* Animated Underline */}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[2px] bg-emerald origin-left transition-transform duration-300 ease-out scale-x-0 group-hover:scale-x-100 ${
                        isActive ? "scale-x-100" : ""
                      }`}
                      style={{
                        transform: isActive ? "scaleX(1)" : undefined,
                      }}
                    />
                  </Link>
                </MagneticButton>
              );
            })}
          </nav>

          {/* Right Action CTA (Desktop Only) */}
          <div className="hidden md:block">
            <Link href="#visit" passHref legacyBehavior>
              <MagneticButton className="px-6 py-2.5 bg-terracotta text-cream font-bold text-xs uppercase tracking-widest rounded-full shadow-md hover:bg-emerald hover:shadow-neon-emerald hover:scale-105 transition-all duration-300">
                Order / Visit
              </MagneticButton>
            </Link>
          </div>

          {/* Hamburger Icon Trigger (Mobile Only) */}
          <button
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={toggleMobileMenu}
            className="flex flex-col space-y-1.5 z-50 md:hidden p-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-emerald transition-colors"
          >
            {/* Top Bar */}
            <span
              className={`w-6 h-0.5 transition-all duration-300 ease-out ${
                isMobileMenuOpen
                  ? "rotate-45 translate-y-2 bg-cream"
                  : isScrolled
                  ? "bg-forest"
                  : "bg-forest"
              }`}
            />
            {/* Middle Bar */}
            <span
              className={`w-6 h-0.5 transition-opacity duration-200 ease-out ${
                isMobileMenuOpen ? "opacity-0" : "opacity-100 bg-forest"
              }`}
            />
            {/* Bottom Bar */}
            <span
              className={`w-6 h-0.5 transition-all duration-300 ease-out ${
                isMobileMenuOpen
                  ? "-rotate-45 -translate-y-2 bg-cream"
                  : isScrolled
                  ? "bg-forest"
                  : "bg-forest"
              }`}
            />
          </button>

        </div>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={navLinks}
      />
    </>
  );
}

export default Navbar;
