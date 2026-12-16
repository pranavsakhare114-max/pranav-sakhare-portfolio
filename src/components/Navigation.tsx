import type { MouseEvent } from "react";
import { sections, type Section } from "../lib/navigation";

type Props = {
  active: Section;
  onNavigate: (section: Section, fromNav: boolean) => void;
};

export default function Navigation({ active, onNavigate }: Props) {
  function follow(event: MouseEvent<HTMLAnchorElement>, section: Section, fromNav = false) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(section, fromNav);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Pranav Sakhare, home" onClick={(e) => follow(e, "home")}>
        Pranav Sakhare <sup aria-hidden="true">°</sup>
      </a>
      <nav className="section-nav" aria-label="Main navigation">
        {sections.map((section) => (
          <a key={section} href={`#${section}`} aria-current={active === section ? "page" : undefined}
            onClick={(e) => follow(e, section, true)}>
            {section[0].toUpperCase() + section.slice(1)}
          </a>
        ))}
      </nav>
      <a className="talk-link" href="#contact" onClick={(e) => follow(e, "contact")}>
        Let’s Talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
