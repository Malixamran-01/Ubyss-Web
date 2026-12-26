import "./docs.css";
import { useRef, useState } from "react";
import type { Guide } from "../lib/guides";
import { Mascot, type MascotHandle } from "../mascot/Mascot";

export function DocsIndex({ guides, groups }: { guides: Guide[]; groups: readonly string[] }) {
  const [text, setText] = useState("");
  const librarian = useRef<MascotHandle>(null);
  const terms = text.trim().toLowerCase().split(/\s+/);
  const found = guides.filter((g) => terms.every((t) => `${g.title} ${g.summary} ${g.words}`.toLowerCase().includes(t)));
  return (
    <>
      <section className="hero docs-hero bg-sky">
        <div className="wrap">
          <div><h1 className="h1">Set it up, then look things up</h1><div className="docs-search"><label className="field-label" htmlFor="q">Search the docs</label><input id="q" type="search" className="field" value={text} onChange={(e) => { setText(e.target.value); librarian.current?.hop(); }} /></div></div>
          <Mascot ref={librarian} look={found[0]?.look ?? "cloud"} face={found.length ? "open" : "shut"} viewBox="-14 -2 140 154" />
        </div>
      </section>
      <section className="band" style={{ paddingTop: 80 }}>
        <div className="wrap">
          {groups.map((group) => {
            const own = found.filter((g) => g.group === group);
            return own.length > 0 && <div key={group} className="guide-group"><h2>{group}</h2><div className="guides">{own.map((g) => <a key={g.slug} href={`/docs/${g.slug}`}><b>{g.title}</b><span>{g.summary}</span></a>)}</div></div>;
          })}
          <p aria-live="polite" style={{ fontSize: 18 }}>{found.length ? "" : "Nothing about that yet. Try “backup” or “webhook”"}</p>
        </div>
      </section>
    </>
  );
}
