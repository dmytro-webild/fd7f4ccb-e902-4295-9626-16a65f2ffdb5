export default function ImpressumPage() {
  return (
    <div className="bg-background text-foreground py-12 md:py-20">
      <div className="mx-auto w-[var(--container)] max-w-3xl">
        <div className="mb-6">
          <a href="/" className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold hover:underline">
            ← Zurück zur Startseite
          </a>
        </div>

        <h1 className="text-3xl font-bold text-[#1E3A4C] mb-8 font-[family-name:var(--font-heading)]">
          Impressum
        </h1>

        <div className="flex flex-col gap-6 text-foreground/85 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              Angaben gemäß § 5 DDG
            </h2>
            <p>Hausmeisterservice Pan</p>
            <p>Inhaber: [NAME]</p>
            <p>[STRASSE, PLZ] Memmingen</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              Kontakt
            </h2>
            <p>Telefon: 0151 55777369</p>
            <p>E-Mail: hausmeisterservice.pan@gmail.com</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              Umsatzsteuer-ID
            </h2>
            <p>USt-IdNr.: [EINTRAGEN]</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p>Hausmeisterservice Pan</p>
            <p>Inhaber: [NAME]</p>
            <p>[STRASSE, PLZ] Memmingen</p>
          </div>
        </div>
      </div>
    </div>
  );
}
