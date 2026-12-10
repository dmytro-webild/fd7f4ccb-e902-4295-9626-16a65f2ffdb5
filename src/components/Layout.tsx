import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Hausmeisterservice Pan"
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
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterLimeWordmark
          description="Ihr zuverlässiger Partner für Küchen- und Möbelmontage, Reparaturen, Bodenverlegung sowie Hausmeister- und Reinigungsarbeiten in Memmingen und Umgebung."
          primaryButton={{
            text: "Anfrage senden",
            href: "/kontakt"
          }}
          columns={[
            {
              title: "Leistungen",
              links: [
                {
                  text: "Küchen- & Möbelmontage",
                  href: "/kuechen-moebelmontage"
                },
                {
                  text: "Montage & Reparatur",
                  href: "/montage-reparatur"
                },
                {
                  text: "Bodenverlegung",
                  href: "/bodenverlegung"
                },
                {
                  text: "Hausmeister & Reinigung",
                  href: "/hausmeister-reinigung"
                }
              ]
            },
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "/"
                },
                {
                  text: "Kostenlose Besichtigung",
                  href: "/kontakt"
                },
                {
                  text: "Unverbindliches Angebot",
                  href: "/kontakt"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "0151 55777369",
                  href: "tel:0151 55777369"
                },
                {
                  text: "hausmeisterservice.pan@gmail.com",
                  href: "mailto:hausmeisterservice.pan@gmail.com"
                },
                {
                  text: "Memmingen und Umgebung",
                  href: "/kontakt"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "/impressum"
                },
                {
                  text: "Datenschutz",
                  href: "/datenschutz"
                }
              ]
            }
          ]}
          wordmark="Hausmeisterservice Pan"
          city="Memmingen"
          timeZone="Europe/Berlin"
          copyright="© 2026 Hausmeisterservice Pan. Alle Rechte vorbehalten."
        />
      </footer>
    </div>
  );
}
