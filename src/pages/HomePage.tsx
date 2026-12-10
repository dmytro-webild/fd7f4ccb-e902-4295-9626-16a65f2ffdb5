import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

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
          imageSrc="https://img.b2bpic.net/free-photo/real-estate-concept-happy-young-man-searching-home-rent-holding-house-paper-maket-smiling-st_1258-160608.jpg"
          imageAlt="Handwerker bei der Möbelmontage in einer Wohnung"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Alles aus einer Hand"
          linkText="Mehr erfahren"
          items={[
            {
              title: "Küchen- & Möbelmontage",
              description: "Küchenaufbau, -abbau und Möbelmontage in Memmingen.",
              facts: [
                "Küchenaufbau und -anpassung",
                "Möbel- und Schrankmontage",
                "Fachgerechter Ab- und Aufbau"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/tiler-working-renovation-apartment_23-2149278551.jpg",
              imageAlt: "Tiler working on renovation of apartment",
              href: "/kuechen-moebelmontage"
            },
            {
              title: "Montage & Reparatur",
              description: "Wandmontagen, TV-Geräte, Regale und Kleinreparaturen.",
              facts: [
                "TV- und Wandmontagen",
                "Regale, Lampen und Spiegel",
                "Kleinreparaturen aller Art"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/young-builder-orange-work-clothes-yellow-hardhat-using-electric-drill-making-hole-wall_574295-1572.jpg",
              imageAlt: "Young builder in orange work clothes and yellow hardhat using electric drill for making hole in wall",
              href: "/montage-reparatur"
            },
            {
              title: "Bodenverlegung",
              description: "Präzise Verlegung von Laminat- und Vinylböden.",
              facts: [
                "Laminat- und Vinylboden",
                "Saubere Verlegearbeiten",
                "Fachgerechte Vorbereitung"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-hand-using-electric-tool_23-2149394466.jpg",
              imageAlt: "High angle hand using electric tool",
              href: "/bodenverlegung"
            },
            {
              title: "Hausmeister & Reinigung",
              description: "Treppenhausreinigung, Grünanlagen und Pflege.",
              facts: [
                "Treppenhaus- & Reinigung",
                "Pflege von Grünanlagen",
                "Kehr- und Winterdienst"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/young-mother-cleaning-home_23-2150165389.jpg",
              imageAlt: "Young mother cleaning home",
              href: "/hausmeister-reinigung"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="5,0 von 5 Sternen bei MyHammer"
          description="18 echte Bewertungen von zufriedenen Kunden aus Memmingen und Umgebung."
          items={[
            {
              name: "C. M.",
              role: "Bad Wörishofen",
              quote: "Perfekt! Sorgsam, präzise und ohne Drama. Ein Schrankbett ist knifflig. Ich bin absolut zufrieden mit dem Ergebnis.",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-assembling-bed_23-2147782392.jpg",
              imageAlt: "couple assembling furniture with drill"
            },
            {
              name: "Seda G.",
              role: "Kempten",
              quote: "Super netter Kontakt. Alles lief reibungslos. Tolle Arbeit. Immer wieder gerne.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-smiling-professional-woman-having-coffee-break-her-full-working-day-she-holds-paper-cup-outdoors-near-business-building-while-relaxing-enjoying-her-beverage_158595-6859.jpg",
              imageAlt: "woman holding coffee cup"
            },
            {
              name: "Torben P.",
              role: "Tettnang",
              quote: "Sehr freundlicher Helfer, der unsere Aufgaben zu unserer vollen Zufriedenheit erledigt hat. Sehr gerne wieder!",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-grandma-girl-cooking_23-2149168291.jpg",
              imageAlt: "woman and girl inspecting kitchen"
            }
          ]}
        />
      </div>
    </>
  );
}
