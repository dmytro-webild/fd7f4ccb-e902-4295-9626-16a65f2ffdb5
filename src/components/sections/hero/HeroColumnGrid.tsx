import { useRef } from "react";
import { motion } from "motion/react";

type Cta = { text: string; href: string };

type HeroColumnGridProps = {
  title?: string;
  description?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  imageSrc?: string;
  imageAlt?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HeroColumnGrid = ({
  title = "Zuverlässiger Service für Haus, Wohnung und Immobilie",
  description = "Ihr Partner in Memmingen für Montage, Reparatur und Instandhaltung. Kostenlose Besichtigung und unverbindliches Angebot.",
  primaryButton = { text: "Anfrage senden", href: "/kontakt" },
  secondaryButton = { text: "Jetzt anrufen: 0151 55777369", href: "tel:+4915155777369" },
  imageSrc = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882682-bwglp1up.png",
  imageAlt = "Hausmeisterservice Pan Maskottchen Eichhörnchen mit Wasserwaage",
  introDelay = 0.2,
  ariaLabel,
  className = "",
}: HeroColumnGridProps) => {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      ref={ref}
      aria-label={ariaLabel || "Hero section"}
      className={`relative py-12 md:py-20 bg-[#1E3A4C] text-white overflow-hidden ${className}`}
    >
      <div className="mx-auto w-[var(--container)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-block px-3 py-1 rounded bg-[#4A8F3C]/20 border border-[#4A8F3C]/40 text-[#4A8F3C] text-xs font-mono uppercase tracking-wider font-semibold">
            Memmingen & Umgebung
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white">
            {title}
          </h1>
          <p className="text-lg text-white/90 leading-relaxed max-w-2xl">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={primaryButton.href}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#4A8F3C] text-white font-medium text-base hover:bg-[#3f7a33] transition-colors shadow-sm"
            >
              {primaryButton.text}
            </a>
            <a
              href={secondaryButton.href}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/10 text-white border border-white/30 font-medium text-base hover:bg-white/20 transition-colors"
            >
              {secondaryButton.text}
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs text-white/70 pt-2 font-mono">
            <span>✓ Kostenlose Besichtigung</span>
            <span>•</span>
            <span>✓ Unverbindliches Angebot</span>
          </div>
        </div>

        {/* Right Column: Mascot Image */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: introDelay }}
            className="relative w-full max-w-md aspect-square flex items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/10 shadow-lg"
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroColumnGrid;
