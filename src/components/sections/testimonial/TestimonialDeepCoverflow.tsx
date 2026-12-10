import { motion } from "motion/react";
import { Star, ExternalLink } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { name: string; role?: string; quote: string };

type TestimonialDeepCoverflowProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Testimonial[] = [
  {
    name: "C. M.",
    role: "Bad Wörishofen",
    quote: "Perfekt! Sorgsam, präzise und ohne Drama. Ein Schrankbett ist eine Herausforderung. Ich bin absolut zufrieden mit dem Ergebnis."
  },
  {
    name: "Seda G.",
    role: "Kempten",
    quote: "Super netter Kontakt. Alles lief reibungslos. Tolle Arbeit. Immer wieder gerne."
  },
  {
    name: "Torben P.",
    role: "Tettnang",
    quote: "Sehr freundlicher Helfer, der unsere Aufgaben zu unserer vollen Zufriedenheit erledigt hat. Wir werden ihn bei nächster Gelegenheit gerne wieder beauftragen."
  }
];

const TestimonialDeepCoverflow = ({
  label,
  title = "5,0 von 5 Sternen bei MyHammer",
  description = "18 Bewertungen auf MyHammer",
  items = defaultItems,
  ariaLabel,
  className,
}: TestimonialDeepCoverflowProps) => {
  const list = items;

  return (
    <section
      data-tone="deep"
      aria-label={ariaLabel ?? title ?? "Testimonials"}
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-6 text-center">
        {label && (
          <div className="bg-[#4A8F3C]/10 text-[#4A8F3C] px-3 py-1 rounded-full text-xs font-semibold font-mono uppercase">
            {label}
          </div>
        )}

        {/* Stars Header */}
        <div className="flex items-center justify-center gap-1.5 text-amber-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="size-6 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {title && (
          <MaskedLineReveal
            tag="h2"
            text={title}
            stagger={0.06}
            className="mx-auto max-w-2xl text-balance text-2xl sm:text-3xl font-bold text-[#1E3A4C] font-[family-name:var(--font-heading)]"
          />
        )}

        {description && (
          <p className="mx-auto max-w-lg text-balance text-base sm:text-lg font-medium text-[#4A8F3C]">
            {description}
          </p>
        )}
      </div>

      {/* Testimonials Grid without any photos or avatars */}
      <div className="mx-auto mt-10 grid w-[var(--container)] grid-cols-1 md:grid-cols-3 gap-6">
        {list.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex flex-col justify-between rounded-xl border border-[#D9E2E7] bg-white p-6 hover:border-[#4A8F3C] hover:shadow-lg transition-all duration-300"
          >
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400" />
                ))}
              </div>
              <blockquote className="text-foreground/90 text-sm leading-relaxed mb-6 font-normal italic">
                “{item.quote}”
              </blockquote>
            </div>

            <div className="pt-4 border-t border-border/60">
              <p className="font-bold text-[#1E3A4C] text-base">{item.name}</p>
              {item.role && (
                <p className="text-xs text-muted-foreground font-medium mt-0.5">{item.role}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* MyHammer Button */}
      <div className="mx-auto mt-10 flex justify-center">
        <a
          href="https://www.my-hammer.de/auftragnehmer/hausmeisterservice-pan/bewertungen"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1E3A4C] text-white font-medium text-sm hover:bg-[#162d3b] transition-all shadow-md group"
        >
          <span>Alle Bewertungen auf MyHammer</span>
          <ExternalLink className="size-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default TestimonialDeepCoverflow;
