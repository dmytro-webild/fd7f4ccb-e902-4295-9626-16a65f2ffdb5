export default function DatenschutzPage() {
  return (
    <div className="bg-background text-foreground py-12 md:py-20">
      <div className="mx-auto w-[var(--container)] max-w-3xl">
        <div className="mb-6">
          <a href="/" className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold hover:underline">
            ← Zurück zur Startseite
          </a>
        </div>

        <h1 className="text-3xl font-bold text-[#1E3A4C] mb-8 font-[family-name:var(--font-heading)]">
          Datenschutzerklärung
        </h1>

        <div className="flex flex-col gap-6 text-foreground/85 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              1. Datenschutz auf einen Blick
            </h2>
            <p>
              Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Personenbezogene Daten werden vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften behandelt.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              2. Datenerfassung auf dieser Website
            </h2>
            <p>
              Die Datennutzung erfolgt ausschließlich zur Bearbeitung Ihrer Kontaktanfragen per Formular oder Telefon. Es werden keine Daten ohne Ihre Zustimmung an Dritte weitergegeben.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1E3A4C] mb-2 font-[family-name:var(--font-heading)]">
              3. Ihre Rechte
            </h2>
            <p>
              Sie haben jederzeit das Recht auf kostenlose Auskunft über Ihre gespeicherten personenbezogenen Daten sowie ein Recht auf Berichtigung oder Löschung.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
