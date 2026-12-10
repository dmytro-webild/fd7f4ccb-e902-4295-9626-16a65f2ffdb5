import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

const MASCOT_URL = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882682-bwglp1up.png";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Hausmeisterservice Pan"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Zuverlässiger Service für Haus, Wohnung und Immobilie"
          description="Ihr Partner in Memmingen für Montage, Reparatur und Instandhaltung. Kostenlose Besichtigung und unverbindliches Angebot."
          primaryButton={{
            text: "Anfrage senden",
            href: "/kontakt"
          }}
          secondaryButton={{
            text: "Jetzt anrufen: 0151 55777369",
            href: "tel:+4915155777369"
          }}
          imageSrc={MASCOT_URL}
          imageAlt="Hausmeisterservice Pan Maskottchen Eichhörnchen mit Wasserwaage"
          introDelay={0.5}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Alles aus einer Hand"
          linkText="Mehr erfahren"
          items={[
            {
              title: "Küchen- & Möbelmontage",
              description: "Küchenaufbau, -abbau, Küchenanpassung sowie Möbel- und Schrankmontage.",
              facts: [
                "Küchenaufbau und -anpassung",
                "Möbel- und Schrankmontage",
                "Fachgerechter Ab- und Aufbau"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/interior-design-modern-building_1262-3035.jpg?_wi=1",
              imageAlt: "kitchen assembly installation without people",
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
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796941243754-rmndrh6f.jpg?_wi=2",
              imageAlt: "TV-Wand mit Holzlamellen und Fernseher",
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
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882692-7qm2vjsh.png?_wi=2",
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
              imageSrc: "https://img.b2bpic.net/free-photo/interior-design-modern-building_1262-3035.jpg?_wi=2",
              imageAlt: "Gepflegtes Treppenhaus und Wohngebäude",
              href: "/hausmeister-reinigung"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="5,0 von 5 Sternen bei MyHammer"
          description="18 Bewertungen auf MyHammer"
          items={[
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
          ]}
        />
      </div>
    </>
  );
}
