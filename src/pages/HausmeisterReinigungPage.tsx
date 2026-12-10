import Media from "@/components/kit/Media";

const BUILDING_IMAGE = "https://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150713071.jpg";

export default function HausmeisterReinigungPage() {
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
          Hausmeister & Reinigung
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-3xl leading-relaxed">
          Zuverlässige Hausmeister- und Reinigungsdienste in Memmingen. Wir kümmern uns um die Pflege, Werterhaltung und Sauberkeit Ihrer Wohn- und Gewerbeimmobilie.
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
                Treppenhausreinigung & Gebäudereinigung
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Regelmäßige und gründliche Säuberung von Treppenaufgängen, Podesten, Eingangsbereichen, Kellerräumen und Gemeinschaftsflächen für Mehrfamilienhäuser und Firmen.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Außenbereich & Grünanlagen
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Pflege von Außenanlagen: Rasenmähen, Heckenschnitt, Säuberung von Wegen und Zufahrten sowie Entfernen von Laub und Unkraut für ein gepflegtes Erscheinungsbild.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Regelmäßige Betreuung & Objektkontrolle
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Laufende Überwachung der Haustechnik, Leuchtmittelwechsel, Kontrolle der Schließanlagen sowie pünktliches Bereitstellen der Mülltonnen zur Abholung.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Kehr- und Winterdienst nach Absprache
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Zuverlässiger Räum- und Streudienst bei Schnee und Eis nach Absprache, damit Wege und Zufahrten jederzeit sicher begehbar bleiben.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-xl overflow-hidden border border-[#D9E2E7] bg-white shadow-md">
              <Media
                src={BUILDING_IMAGE}
                alt="Gepflegtes Treppenhaus und Wohngebäude"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-[#1E3A4C] text-white text-sm text-center">
                Gründliche Betreuung für Mehrfamilienhäuser & Gewerbe
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 p-8 rounded-2xl bg-[#1E3A4C] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2 font-[family-name:var(--font-heading)]">
              Suchen Sie einen zuverlässigen Hausmeister in Memmingen?
            </h3>
            <p className="text-white/80 text-sm">
              Wir erstellen ein maßgeschneidertes Reinigungskonzept für Ihre Immobilie.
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
