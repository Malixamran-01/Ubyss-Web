import "./docs.css";
import { useRef } from "react";
import { moveThrough, Results, useDocsSearch } from "../components/DocsSearch";
import type { Guide } from "../lib/guides";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import type { LookName } from "../mascot/looks";

export function DocsIndex({ guides, groups }: { guides: Guide[]; groups: readonly string[] }) {
  const { text, setText, load, hits, ready, failed } = useDocsSearch();
  const librarian = useRef<MascotHandle>(null);
  const typed = text.trim();
  const none = ready && typed && !hits.length;
  const [first, ...rest] = groups;
  return (
    <div onKeyDown={moveThrough}>
      <section className="hero docs-hero bg-sky">
        <div className="wrap">
          <div><h1 className="h1">Set it up, then look things up</h1><div className="docs-search"><label className="field-label" htmlFor="q">Search the docs</label><input id="q" type="search" autoComplete="off" className="field" value={text} onFocus={load} onChange={(e) => { load(); setText(e.target.value); librarian.current?.hop(); }} /></div></div>
          <Mascot ref={librarian} look={(hits[0]?.part.look as LookName | undefined) ?? "cloud"} face={none ? "shut" : "open"} viewBox="-14 -2 140 154" />
        </div>
      </section>
      <section className="band docs-list">
        <div className="wrap">
          <p aria-live="polite" className={typed && (none || failed) ? "docs-note" : "sr-only"}>{!typed ? "" : failed ? "Search couldn’t load. Try again in a moment" : none ? "Nothing about that yet. Try “backup” or “webhook”" : ready ? `${hits.length} results` : ""}</p>
          {typed && hits.length > 0 ? <Results hits={hits} /> : (
            <>
              <h2 className="docs-group">{first}</h2>
              <div className="guides">{guides.filter((g) => g.group === first).map((g) => <a key={g.slug} href={`/docs/${g.slug}`}><b>{g.title}</b><span>{g.summary}</span></a>)}</div>
              <div className="topics">
                {rest.map((group) => (
                  <details key={group} className="topic" name="topic">
                    <summary><h2>{group}</h2><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></summary>
                    <ul>{guides.filter((g) => g.group === group).map((g) => <li key={g.slug}><a href={`/docs/${g.slug}`}>{g.title}</a></li>)}</ul>
                  </details>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
