import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";
import MobileActionBar from "@/components/ui/MobileActionBar";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground pb-14 md:pb-0" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="PMCG"
          navItems={[
            {
              name: "About & Leadership",
              href: "/about"
            },
            {
              name: "Our Units",
              href: "/units"
            },
            {
              name: "Locations & Access",
              href: "/locations"
            },
            {
              name: "Governance",
              href: "/governance"
            },
            {
              name: "Education & Careers",
              href: "/education"
            },
            {
              name: "Employers & IOD",
              href: "/employers"
            },
            {
              name: "Community & CSI",
              href: "/community"
            }
          ]}
          contact={{
            text: "Cordelia@casualtygroup.co.za",
            href: "mailto:Cordelia@casualtygroup.co.za"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="PMCG"
          links={[
            {
              text: "About & Leadership",
              href: "/about"
            },
            {
              text: "Our Hospital Units",
              href: "/units"
            },
            {
              text: "Clinical Governance",
              href: "/governance"
            },
            {
              text: "Education & Careers",
              href: "/education"
            },
            {
              text: "LinkedIn",
              href: "https://www.linkedin.com/company/prime-medical-casualty-group/"
            }
          ]}
          tagline="Emergency care, clinical leadership and learning, centred on people."
          copyright="© 2026 Prime Medical Casualty Group. All rights reserved."
        />
      </footer>
      <MobileActionBar />
    </div>
  );
}
