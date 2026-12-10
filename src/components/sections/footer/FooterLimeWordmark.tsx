type FooterLimeWordmarkProps = {
  ariaLabel?: string;
  className?: string;
};

const MASCOT_URL = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882682-bwglp1up.png";

const FooterLimeWordmark = ({ ariaLabel }: FooterLimeWordmarkProps) => {
  return (
    <footer aria-label={ariaLabel ?? "Footer"} className="w-full bg-[#1E3A4C] text-white py-10 px-4 sm:px-6">
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/15">
          {/* Column 1: Small Mascot, short sentence, button */}
          <div className="flex flex-col items-start gap-3">
            <a href="/" className="flex items-center gap-2">
              <img
                src={MASCOT_URL}
                alt="Hausmeisterservice Pan Eichhörnchen Maskottchen"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="text-white/80 text-sm leading-relaxed">
              Ihr zuverlässiger Partner für Hausmeister- und Montageservices in Memmingen und Umgebung.
            </p>
            <a
              href="/kontakt"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#4A8F3C] text-white font-medium text-xs sm:text-sm hover:bg-[#3f7a33] transition-colors mt-1"
            >
              Anfrage senden
            </a>
          </div>

          {/* Column 2: Leistungen */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white text-base tracking-wide font-[family-name:var(--font-heading)]">
              Leistungen
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              <li>
                <a href="/kuechen-moebelmontage" className="hover:text-white transition-colors">
                  Küchen- & Möbelmontage
                </a>
              </li>
              <li>
                <a href="/montage-reparatur" className="hover:text-white transition-colors">
                  Montage & Reparatur
                </a>
              </li>
              <li>
                <a href="/bodenverlegung" className="hover:text-white transition-colors">
                  Bodenverlegung
                </a>
              </li>
              <li>
                <a href="/hausmeister-reinigung" className="hover:text-white transition-colors">
                  Hausmeister & Reinigung
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Kontakt */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white text-base tracking-wide font-[family-name:var(--font-heading)]">
              Kontakt
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              <li>
                <a href="tel:+4915155777369" className="hover:text-white transition-colors">
                  0151 55777369
                </a>
              </li>
              <li>
                <a href="mailto:hausmeisterservice.pan@gmail.com" className="hover:text-white transition-colors break-all">
                  hausmeisterservice.pan@gmail.com
                </a>
              </li>
              <li>
                <a href="/kontakt" className="hover:text-white transition-colors">
                  Memmingen und Umgebung
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Rechtliches */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white text-base tracking-wide font-[family-name:var(--font-heading)]">
              Rechtliches
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              <li>
                <a href="/impressum" className="hover:text-white transition-colors">
                  Impressum
                </a>
              </li>
              <li>
                <a href="/datenschutz" className="hover:text-white transition-colors">
                  Datenschutz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 text-center text-xs text-white/70">
          © 2026 Hausmeisterservice Pan
        </div>
      </div>
    </footer>
  );
};

export default FooterLimeWordmark;
