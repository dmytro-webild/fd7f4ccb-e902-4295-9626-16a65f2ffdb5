import { Outlet } from "react-router-dom";
import { Phone } from "lucide-react";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

const MASCOT_URL = "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796939882682-bwglp1up.png";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground pb-16 md:pb-0" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Hausmeisterservice Pan"
          logoSrc={MASCOT_URL}
          navItems={[
            {
              name: "Start",
              href: "/"
            },
            {
              name: "Küchen- & Möbelmontage",
              href: "/kuechen-moebelmontage"
            },
            {
              name: "Montage & Reparatur",
              href: "/montage-reparatur"
            },
            {
              name: "Bodenverlegung",
              href: "/bodenverlegung"
            },
            {
              name: "Hausmeister & Reinigung",
              href: "/hausmeister-reinigung"
            }
          ]}
          primaryButton={{
            text: "Anfrage senden",
            href: "/kontakt"
          }}
          introDelay={0.5}
        />
      </header>
      <main className="flex-grow pt-24" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterLimeWordmark />
      </footer>

      {/* Fixed Mobile Call Button */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
        <a
          href="tel:+4915155777369"
          className="flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full bg-[#4A8F3C] text-white font-bold text-base shadow-xl hover:bg-[#3f7a33] active:scale-[0.98] transition-all"
        >
          <Phone className="size-5 shrink-0 fill-current" />
          <span>Anrufen</span>
        </a>
      </div>
    </div>
  );
}
