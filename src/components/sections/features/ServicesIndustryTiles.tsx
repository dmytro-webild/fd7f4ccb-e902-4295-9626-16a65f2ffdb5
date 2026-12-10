import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Industry = {
  title: string;
  description?: string;
  facts?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href: string;
};

type ServicesIndustryTilesProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Industry[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Industry[] = [
  {
    title: "Küchen- & Möbelmontage",
    description: "Küchenaufbau, -abbau, Küchenanpassung sowie Möbel- und Schrankmontage.",
    facts: [
      "Küchenaufbau und -anpassung",
      "Möbel- und Schrankmontage",
      "Fachgerechter Ab- und Aufbau"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/blend-minimal-nordic-interior-design-with-japanese-wabi-sabi-style_23-2151160101.jpg",
    imageAlt: "Blend of minimal nordic interior design with japanese wabi-sabi style",
    href: "/kuechen-moebelmontage"
  },
  {
    title: "Montage & Reparatur",
    description: "TV- und Wandmontagen (z. B. 98-Zoll-TV), Regale, Lampen, Spiegel und Kleinreparaturen.",
    facts: [
      "TV- und Wandmontagen",
      "Regale, Lampen und Spiegel",
      "Kleinreparaturen aller Art"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882686-78vef5ap.png?_wi=1",
    imageAlt: "TV-Wand mit Holzlamellen",
    href: "/montage-reparatur"
  },
  {
    title: "Bodenverlegung",
    description: "Laminat- und Vinylbodenverlegung mit sauberem Zuschnitt und staubarmem Arbeiten.",
    facts: [
      "Laminat- & Vinylboden",
      "Saubere Verlegearbeiten",
      "Fachgerechte Vorbereitung"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882692-7qm2vjsh.png?_wi=1",
    imageAlt: "Festool Sauger für staubarmes Arbeiten",
    href: "/bodenverlegung"
  },
  {
    title: "Hausmeister & Reinigung",
    description: "Treppenhausreinigung, Gebäudereinigung, Außenbereich, Grünanlagen & Winterdienst.",
    facts: [
      "Treppenhaus- & Reinigung",
      "Pflege von Grünanlagen",
      "Kehr- und Winterdienst"
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/low-angle-view-concrete-stairs-with-central-bicycle-ramp-japan_1308-190410.jpg",
    imageAlt: "Gepflegtes Treppenhaus und Wohngebäude",
    href: "/hausmeister-reinigung"
  }
];

const ServicesIndustryTiles = ({
  label,
  title = "Alles aus einer Hand",
  description = "Professionelle Dienstleistungen in Memmingen und Umgebung.",
  items = defaultItems,
  linkText = "Mehr erfahren",
  ariaLabel,
  className,
}: ServicesIndustryTilesProps) => {
  return (
    <section
      aria-label={ariaLabel ?? title ?? "Leistungen"}
      className={cn("relative overflow-x-clip bg-background py-16 md:py-24 text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {(label || title || description) && (
          <div className="flex flex-col items-start gap-4 mb-10">
            {label && (
              <span className="bg-[#4A8F3C]/10 text-[#4A8F3C] px-3 py-1 rounded text-xs font-mono uppercase font-semibold">
                {label}
              </span>
            )}
            {title && (
              <MaskedLineReveal
                tag="h2"
                text={title}
                className="text-3xl md:text-4xl font-bold tracking-tight text-[#1E3A4C] font-[family-name:var(--font-heading)]"
              />
            )}
            {description && (
              <p className="text-muted-foreground text-base max-w-2xl">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="group flex flex-col justify-between rounded-xl border border-[#D9E2E7] bg-white p-5 hover:border-[#4A8F3C] hover:shadow-lg transition-all duration-300"
            >
              <div>
                {item.imageSrc && (
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg mb-4 bg-gray-50">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <h3 className="text-xl font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                )}
                {item.facts && item.facts.length > 0 && (
                  <ul className="flex flex-col gap-1.5 mb-6 text-xs text-muted-foreground border-t border-[#D9E2E7] pt-3">
                    {item.facts.map((fact, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <span className="text-[#4A8F3C] font-bold">✓</span>
                        <span className="text-foreground/90">{fact}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-2 border-t border-[#D9E2E7] flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A8F3C] group-hover:translate-x-1 transition-transform">
                  {linkText}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesIndustryTiles;
