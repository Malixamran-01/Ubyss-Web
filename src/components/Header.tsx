import { useEffect, useRef, useState } from "react";
import { NAV } from "../config";
import { Brand } from "./Brand";

/** `light` is for dark pages: cream text and buttons. */
export function Header({ path, light = false }: { path: string; light?: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const tone = light ? "cream" : "ink";
  const here = (href: string) => (path === href || path.startsWith(`${href}/`) ? ("page" as const) : undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header ${light ? "on-dark" : ""}`}>
      <div className="wrap">
        <div className="header-row">
          <Brand light={light} />
          <nav className="nav" aria-label="Main">
            {NAV.map((l) => <a key={l.href} href={l.href} aria-current={here(l.href)}>{l.name}</a>)}
          </nav>
          <a href="/get" className={`btn ${tone} header-get`}>Get Ubyss</a>
          <button ref={button} type="button" className={`btn ${tone} menu-button`} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
        {open && (
          <nav className="menu" id="menu" aria-label="Menu">
            {[{ name: "Home", href: "/" }, ...NAV, { name: "Get Ubyss", href: "/get" }].map((l) => (
              <a key={l.href} href={l.href} aria-current={l.href === "/" ? (path === "/" ? "page" : undefined) : here(l.href)}>{l.name}</a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
