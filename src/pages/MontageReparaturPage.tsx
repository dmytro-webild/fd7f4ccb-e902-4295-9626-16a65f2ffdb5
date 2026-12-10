import Media from "@/components/kit/Media";

const MAIN_TV_IMAGE = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796941243754-rmndrh6f.jpg";
const FESTOOL_DRILL_IMAGE = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882684-3z57oxgs.png";

export default function MontageReparaturPage() {
  return (
    <div className="bg-background text-foreground py-12 md:py-20">
      <div className="mx-auto w-[var(--container)]">
        {/* Breadcrumb */}
        <div className="mb-6">
          <a href="/" className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold hover:underline">
            ← Zurück zur Startseite
          </a>
        </div>

        {/* Page Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E3A4C] mb-6 font-[family-name:var(--font-heading)]">
          Montage & Reparatur
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-3xl leading-relaxed">
          Ihr Profi in Memmingen für Wandmontagen aller Art, individuelle Aufhängungen und schnelle Reparaturen. Sichere Befestigung auch bei schweren Gegenständen und schwierigen Wandtypen.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <a
            href="/kontakt"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#4A8F3C] text-white font-medium text-base hover:bg-[#3f7a33] transition-colors shadow-sm"
          >
            Anfrage senden
          </a>
          <a
            href="tel:+4915155777369"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#1E3A4C] text-white font-medium text-base hover:bg-[#152a37] transition-colors"
          >
            Jetzt anrufen: 0151 55777369
          </a>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Services List */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                TV- und Wandmontagen (z. B. 98-Zoll-TV)
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Sichere und ausgerichtete Wandmontage von Fernsehern aller Größen – von kompakten Displays bis hin zu riesigen 98-Zoll-TVs an Holz- oder Betonwänden. Inklusive sauberer Kabelverlegung.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Regale, Lampen und Spiegel
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Präzise Anbringung von Wandregalen, schweren Spiegeln, Deckenleuchten, Wandlampen und Dekorationselementen mit der passenden Dübel- und Befestigungstechnik.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Individuelle Montagelösungen
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Maßgeschneiderte Befestigungslösungen für besondere Raumsituationen, Dachschrägen oder Spezialkonstruktionen – fachgerecht konzipiert und montiert.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Kleinreparaturen und Instandhaltung
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Zügiges Beheben von Defekten im Haushalt: Justierung von Türen und Schränken, Austausch defekter Beschläge, Abdichtungen und allgemeine Kleinreparaturen.
              </p>
            </div>
          </div>

          {/* Images Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 sticky top-28">
            <div className="rounded-xl overflow-hidden border border-[#D9E2E7] bg-white shadow-md">
              <Media
                src={MAIN_TV_IMAGE}
                alt="TV-Wand mit modernen Holzlamellen"
                className="w-full h-auto object-cover"
              />
              <div className="p-3 bg-[#1E3A4C] text-white text-xs font-medium text-center">
                Hauptbild: TV-Wandmontage mit Holzlamellen
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#D9E2E7] bg-white shadow-md">
              <Media
                src={FESTOOL_DRILL_IMAGE}
                alt="Festool KHC 18 Akku-Bohrhammer Werkzeug"
                className="w-full h-auto object-cover"
              />
              <div className="p-3 bg-[#1E3A4C] text-white text-xs font-medium text-center">
                Professionelles Werkzeug: Festool Akku-Bohrhammer
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 p-8 rounded-2xl bg-[#1E3A4C] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2 font-[family-name:var(--font-heading)]">
              Montage- oder Reparaturwunsch in Memmingen?
            </h3>
            <p className="text-white/80 text-sm">
              Senden Sie uns eine Nachricht oder rufen Sie uns direkt an.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/kontakt"
              className="px-6 py-3 rounded-full bg-[#4A8F3C] text-white font-medium text-sm hover:bg-[#3f7a33] transition-colors"
            >
              Anfrage senden
            </a>
            <a
              href="tel:+4915155777369"
              className="px-6 py-3 rounded-full bg-white/10 text-white border border-white/20 font-medium text-sm hover:bg-white/20 transition-colors"
            >
              0151 55777369
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
