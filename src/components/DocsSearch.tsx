import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { find, loadParts, type Hit, type Part } from "../lib/search";

/** Searches the text of every guide. `panel` floats the results under the box; otherwise the page places them. */
export function useDocsSearch() {
  const [text, setText] = useState("");
  const [parts, setParts] = useState<Part[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = () => { if (!parts) loadParts().then((p) => { setParts(p); setFailed(false); }, () => setFailed(true)); };
  const hits = parts ? find(parts, text) : [];
  return { text, setText, load, hits, ready: !!parts, failed };
}

export function Results({ hits, onGo }: { hits: Hit[]; onGo?: () => void }) {
  return (
    <ul className="hits">
      {hits.map(({ part, before, match, after }) => (
        <li key={part.slug + part.id}>
          <a href={`/docs/${part.slug}${part.id ? `#${part.id}` : ""}`} onClick={onGo}>
            <b>{part.heading || part.title}</b>
            <span className="hit-place">{part.heading ? `${part.group}, ${part.title}` : part.group}</span>
            <span className="hit-text">{before}<mark>{match}</mark>{after}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Up and down move between the box and its results. */
export function moveThrough(e: KeyboardEvent<HTMLElement>) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const stops = [...e.currentTarget.querySelectorAll<HTMLElement>("input, .hits a")];
  const next = stops[stops.indexOf(document.activeElement as HTMLElement) + (e.key === "ArrowDown" ? 1 : -1)];
  if (next) { e.preventDefault(); next.focus(); }
}

export function DocsSearch() {
  const { text, setText, load, hits, ready, failed } = useDocsSearch();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const key = (e: globalThis.KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]");
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); input.current?.focus(); }
    };
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, []);
  const typed = text.trim();
  return (
    <div className="find" ref={box}
      onKeyDown={(e) => { if (e.key === "Escape") { setOpen(false); input.current?.focus(); } else moveThrough(e); }}
      onBlur={(e) => { if (e.relatedTarget && !box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <label className="sr-only" htmlFor="find">Search the docs</label>
      <input ref={input} id="find" type="search" autoComplete="off" placeholder="Search the docs" value={text}
        onFocus={() => { load(); setOpen(true); }}
        onChange={(e) => { setText(e.target.value); setOpen(true); }}
        onKeyDown={(e) => { if (e.key === "Enter") box.current?.querySelector<HTMLAnchorElement>(".hits a")?.click(); }} />
      {!text && <kbd aria-hidden="true">/</kbd>}
      {open && typed && (ready || failed) && (
        <div className="find-panel">
          {hits.length > 0 && <Results hits={hits} onGo={() => setOpen(false)} />}
          <p className={hits.length ? "sr-only" : ""} aria-live="polite">{failed ? "Search couldn’t load. Try again in a moment" : hits.length ? `${hits.length} results` : `Nothing found for “${typed}”`}</p>
        </div>
      )}
    </div>
  );
}
