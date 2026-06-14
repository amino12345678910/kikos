import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-cream text-ink overflow-hidden">
      <div className="max-w-2xl text-center space-y-8">
        
        {/* Animated tag */}
        <Reveal yOffset={15} delay={0.1}>
          <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
            Sip. Relax. Enjoy.
          </span>
        </Reveal>

        {/* Big Editorial Title */}
        <Reveal yOffset={30} delay={0.25}>
          <h1 className="text-4xl sm:text-7xl font-serif text-forest font-black tracking-tight leading-[1.1]">
            Kiko&apos;s <br className="sm:hidden" /> Coffee & Co
          </h1>
        </Reveal>

        {/* Secondary description */}
        <Reveal yOffset={30} delay={0.4}>
          <p className="text-base sm:text-lg text-ink/80 max-w-md mx-auto font-sans leading-relaxed">
            Come for coffee, stay for the vibe ✨ Cozy specialty coffee shop, lounge & sports screening spot in Menzah 5, Tunis.
          </p>
        </Reveal>

        {/* Magnetic CTA buttons */}
        <Reveal yOffset={30} delay={0.55} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/design-system" passHref legacyBehavior>
            <MagneticButton className="px-8 py-4 bg-forest text-cream font-bold text-sm rounded-full shadow-lg hover:shadow-neon-emerald hover:bg-emerald transition-all duration-300">
              Explore Design System
            </MagneticButton>
          </Link>
          <a href="https://instagram.com/kikos.coffeeandco" target="_blank" rel="noopener noreferrer" className="inline-block">
            <MagneticButton className="px-8 py-4 bg-transparent border-2 border-forest text-forest font-bold text-sm rounded-full hover:bg-forest/5 transition-all duration-300">
              Follow @kikos.coffeeandco
            </MagneticButton>
          </a>
        </Reveal>

      </div>
    </main>
  );
}
