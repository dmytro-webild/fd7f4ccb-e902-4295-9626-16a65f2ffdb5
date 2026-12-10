import Media from "@/components/kit/Media";

const KITCHEN_IMAGE = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796941243751-jo7b5tfe.png";

export default function KuechenMoebelmontagePage() {
  return (
    <div className="bg-background text-foreground py-12 md:py-20">
      <div className="mx-auto w-[var(--container)]">
        {/* Breadcrumb / Badge */}
        <div className="mb-6">
          <a href="/" className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold hover:underline">
            ← Zurück zur Startseite
          </a>
        </div>

        {/* Page Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E3A4C] mb-6 font-[family-name:var(--font-heading)]">
          Küchen- & Möbelmontage
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-3xl leading-relaxed">
          Fachgerechte Montage und Demontage von Küchen und Möbeln in Memmingen und Umgebung. Wir sorgen für Präzision, Passgenauigkeit und saubere Ausführung.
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
                Küchenaufbau
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Professionelle Montage von Einbauküchen aller Hersteller. Wir bauen Unter- und Oberschränke auf, richten sie exakt aus und montieren Küchengeräte fachgerecht.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Küchenabbau
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Zusammen mit dem Umzug oder bei Neuanschaffung: Sorgfältige Demontage bestehender Küchen ohne Beschädigung von Wänden, Böden oder Anschlüssen.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Küchenanpassung
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Präziser Zuschnitt von Arbeitsplatten, Nischenverkleidungen und Aussparungen für Spülen und Kochfelder für eine perfekt sitzende Küche.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Möbel- und Schrankmontage
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Zuverlässiger Aufbau von Kleiderschränken, Schrankwänden, Tischen, Betten und Systemmöbeln jeglicher Art – schnell, stabil und millimetergenau.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-xl overflow-hidden border border-[#D9E2E7] bg-white shadow-md">
              <Media
                src={KITCHEN_IMAGE}
                alt="Moderne Einbauküche mit Holzfronten"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-[#1E3A4C] text-white text-sm text-center font-medium">
                Höchste Genauigkeit bei jedem Auf- & Umbau
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 p-8 rounded-2xl bg-[#1E3A4C] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2 font-[family-name:var(--font-heading)]">
              Haben Sie Fragen oder benötigen Sie ein Angebot?
            </h3>
            <p className="text-white/80 text-sm">
              Wir beraten Sie gerne kostenlos und unverbindlich.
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
