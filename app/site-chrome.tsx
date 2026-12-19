import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const links = {
  github: "https://github.com/babukre1",
  linkedin: "https://www.linkedin.com/in/abuubakarali/",
  email: "mailto:abubakar4official@gmail.com",
  emailText: "abubakar4official@gmail.com",
  phone: "tel:+252611602428",
  phoneText: "+252 611 602 428",
  cv: "/Abubakar-Ali-Abdulle-CV.pdf",
};

const navItems = [
  { label: "About", id: "about" },
  { label: "Work", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Awards", id: "awards" },
];

/** Shared top bar. On the home page links are in-page anchors; elsewhere they point back to "/". */
export function SiteHeader({ base = "" }: { base?: string }) {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href={`${base || "/"}#home`}>Abubakar.A</Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => <Link key={item.id} href={`${base}#${item.id}`}>{item.label}</Link>)}
          <a href={links.cv} download>Résumé</a>
        </nav>
        <Link className="nav-cta" href={`${base}#contact`}>Contact <ArrowRight size={15} aria-hidden="true" /></Link>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => <Link key={item.id} href={`${base}#${item.id}`}>{item.label}</Link>)}
            <Link href={`${base}#contact`}>Contact</Link>
            <a href={links.cv} download>Résumé (PDF)</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter({ base = "" }: { base?: string }) {
  return (
    <footer className="site-footer">
      <div className="section footer-row">
        <nav aria-label="Footer">
          <Link href={`${base || "/"}#home`}>Home</Link>
          {navItems.map((item) => <Link key={item.id} href={`${base}#${item.id}`}>{item.label}</Link>)}
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
        <p>© {new Date().getFullYear()} Abubakar Ali Abdulle</p>
      </div>
      <p className="footer-word" aria-hidden="true">Abubakar</p>
    </footer>
  );
}
