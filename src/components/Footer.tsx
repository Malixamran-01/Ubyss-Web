import { FOOTER, SITE } from "../config";
import type { LookName } from "../mascot/looks";
import { MascotDisc } from "../mascot/Mascot";

export function Footer({ look = "moon" }: { look?: LookName }) {
  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-art"><MascotDisc look={look} /></div>
          {FOOTER.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="footer-title">{group.title}</h2>
              <ul>{group.links.map((l) => <li key={l.href}><a href={l.href}>{l.name}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <p className="footer-end">© 2026 {SITE.name}. All rights reserved. Other names and logos belong to their owners</p>
      </div>
    </footer>
  );
}
