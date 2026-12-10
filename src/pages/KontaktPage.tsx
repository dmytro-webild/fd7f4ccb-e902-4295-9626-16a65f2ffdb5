import { useSiteForm } from "@/components/kit/submitForm";

export default function KontaktPage() {
  const form = useSiteForm();

  return (
    <div className="bg-background text-foreground py-12 md:py-20">
      <div className="mx-auto w-[var(--container)]">
        {/* Breadcrumb */}
        <div className="mb-6">
          <a href="/" className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold hover:underline">
            ← Zurück zur Startseite
          </a>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E3A4C] mb-4 font-[family-name:var(--font-heading)]">
              Kontaktieren Sie uns
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Haben Sie Fragen zu unseren Leistungen oder wünschen Sie ein unverbindliches Angebot? Wir melden uns umgehend bei Ihnen!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Contact Info Card */}
            <div className="md:col-span-5 flex flex-col gap-6 p-6 rounded-2xl bg-[#1E3A4C] text-white">
              <h2 className="text-2xl font-bold font-[family-name:var(--font-heading)] mb-2">
                Kontaktdaten
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Kostenlose Besichtigung und unverbindliches Angebot in Memmingen und Umgebung.
              </p>

              <div className="flex flex-col gap-4 border-t border-white/15 pt-4">
                <div className="flex flex-col">
                  <span className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold">Telefon</span>
                  <a href="tel:+4915155777369" className="text-lg font-bold text-white hover:underline mt-1">
                    0151 55777369
                  </a>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold">E-Mail</span>
                  <a href="mailto:hausmeisterservice.pan@gmail.com" className="text-sm font-medium text-white hover:underline mt-1 break-all">
                    hausmeisterservice.pan@gmail.com
                  </a>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-mono uppercase text-[#4A8F3C] font-semibold">Einsatzgebiet</span>
                  <span className="text-sm font-medium text-white mt-1">
                    Memmingen und Umgebung
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-sm">
              <h2 className="text-xl font-bold text-[#1E3A4C] mb-6 font-[family-name:var(--font-heading)]">
                Anfrage senden
              </h2>

              {form.sent ? (
                <div className="p-6 rounded-xl bg-[#4A8F3C]/10 border border-[#4A8F3C]/30 text-center">
                  <h3 className="text-xl font-bold text-[#4A8F3C] mb-2 font-[family-name:var(--font-heading)]">
                    Vielen Dank für Ihre Nachricht!
                  </h3>
                  <p className="text-sm text-foreground/80">
                    Wir haben Ihre Anfrage erhalten und werden uns baldmöglichst bei Ihnen melden.
                  </p>
                </div>
              ) : (
                <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
                  {form.honeypot}

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Ihr vollständiger Name"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#4A8F3C]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                        E-Mail (optional)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder=""
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#4A8F3C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="z. B. 0151 55777369"
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#4A8F3C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground mb-1">
                      Gewünschte Leistung
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#4A8F3C]"
                    >
                      <option value="Küchen- & Möbelmontage">Küchen- & Möbelmontage</option>
                      <option value="Montage & Reparatur">Montage & Reparatur</option>
                      <option value="Bodenverlegung">Bodenverlegung</option>
                      <option value="Hausmeister & Reinigung">Hausmeister & Reinigung</option>
                      <option value="Sonstiges">Sonstiges / Allgemeine Anfrage</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
                      Ihre Nachricht *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Beschreiben Sie kurz Ihr Anliegen..."
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#4A8F3C]"
                    ></textarea>
                  </div>

                  {form.failed && (
                    <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                      {form.error || "Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut."}
                    </div>
                  )}

                  <div>
                    <button
                      type="submit"
                      disabled={form.sending}
                      className="w-full py-3 px-6 rounded-full bg-[#4A8F3C] text-white font-medium text-base hover:bg-[#3f7a33] transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {form.sending ? "Wird gesendet..." : "Nachricht jetzt absenden"}
                    </button>
                    <p className="text-xs text-muted-foreground text-center mt-3 leading-relaxed">
                      Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet. Mehr in der{" "}
                      <a href="/datenschutz" className="underline hover:text-[#4A8F3C] transition-colors">
                        Datenschutzerklärung
                      </a>.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
