import Media from "@/components/kit/Media";

const FESTOOL_VACUUM_IMAGE = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882692-7qm2vjsh.png";

export default function BodenverlegungPage() {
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
          Bodenverlegung
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-3xl leading-relaxed">
          Fachgerechte Verlegung von Laminat- und Vinylböden in Memmingen. Wir achten auf exakte Passform, Trittschalldämmung, saubere Übergänge und staubarme Ausführung.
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
                Laminatbodenverlegung
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Präzise Verlegung von Qualitätslaminat inklusive fachgerechter Untergrundprüfung, Verlegung der Trittschalldämmung und sauberen Übergangsschienen.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Vinylbodenverlegung
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Verlegung von Klick-Vinyl und Klebevinyl. Vinylböden sind strapazierfähig, wasserabweisend und zeichnen sich durch angenehmen Gehkomfort aus.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#D9E2E7] bg-white">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-3 font-[family-name:var(--font-heading)]">
                Sockelleisten und Türabschlüsse
              </h2>
              <p className="text-foreground/85 leading-relaxed">
                Exakter Gehrungsschnitt und Befestigung passender Fußleisten sowie sauberer Einbau von Türschwellen- und Übergangsprofilen für ein perfekt abgerundetes Gesamtbild.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#4A8F3C]/40 bg-[#4A8F3C]/5">
              <div className="flex items-center gap-3 mb-3">
                <span className="p-2 rounded-lg bg-[#4A8F3C] text-white">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <h2 className="text-xl font-bold text-[#1E3A4C] font-[family-name:var(--font-heading)]">
                  Staubarmes, sauberes Arbeiten
                </h2>
              </div>
              <p className="text-foreground/85 leading-relaxed">
                Durch den Einsatz unseres Profi-Absaugmobils (Festool CTL 26) wird feiner Sägestaub direkt bei der Verlegung abgesaugt. Ihre Räume bleiben sauber und staubfrei.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-xl overflow-hidden border border-[#D9E2E7] bg-white shadow-md">
              <Media
                src={FESTOOL_VACUUM_IMAGE}
                alt="Festool CTL 26 E Absaugmobil für staubarmes Arbeiten"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-[#1E3A4C] text-white text-sm font-semibold text-center">
                Staubarmes, sauberes Arbeiten mit Festool-Absaugtechnik
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 p-8 rounded-2xl bg-[#1E3A4C] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2 font-[family-name:var(--font-heading)]">
              Planen Sie einen neuen Bodenbelag?
            </h3>
            <p className="text-white/80 text-sm">
              Wir messen Ihre Flächen aus und machen Ihnen ein verbindliches Angebot.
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
