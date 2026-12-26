/** One searchable part of a guide: its opening, or the text under one heading. */
export interface Part { slug: string; title: string; group: string; look: string; heading: string; id: string; text: string; words: string }
export interface Hit { part: Part; before: string; match: string; after: string }

const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");

/** The best parts for what was typed. Every word must appear; titles and headings count most. At most two parts of one guide. */
export function find(parts: Part[], typed: string, most = 12): Hit[] {
  const terms = plain(typed).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const whole = terms.join(" ");
  const scored: { part: Part; score: number }[] = [];
  for (const part of parts) {
    const title = plain(part.title), heading = plain(part.heading), text = plain(part.text), words = plain(part.words);
    let score = 0;
    for (const t of terms) {
      const start = new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
      const inTitle = start.test(title), inHeading = start.test(heading), inText = start.test(text), inWords = start.test(words);
      if (!inTitle && !inHeading && !inText && !inWords && !text.includes(t)) { score = 0; break; }
      score += (inHeading ? 8 : 0) + (inTitle ? (part.heading ? 3 : 12) : 0) + (inWords ? 12 : 0) + (inText ? 2 : 0) + 1;
    }
    if (!score) continue;
    // The long lists of routes and settings are for looking up exact names, so guides come first.
    if (/-reference$/.test(part.slug)) score /= 2;
    if (title === whole || heading === whole) score += 20;
    else if (text.includes(whole)) score += 3;
    scored.push({ part, score });
  }
  const seen = new Map<string, number>();
  return scored
    .sort((a, b) => b.score - a.score)
    .filter(({ part }) => { const n = seen.get(part.slug) ?? 0; seen.set(part.slug, n + 1); return n < 2; })
    .slice(0, most)
    .map(({ part }) => ({ part, ...snippet(part.text, terms) }));
}

/** A line of text around the first word that matched. */
function snippet(text: string, terms: string[]) {
  const low = plain(text);
  const at = terms.map((t) => low.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0];
  if (at === undefined) return { before: text.slice(0, 120), match: "", after: "" };
  const term = terms.find((t) => low.startsWith(t, at))!;
  const from = at < 50 ? 0 : text.indexOf(" ", at - 40) + 1;
  return { before: (from ? "… " : "") + text.slice(from, at), match: text.slice(at, at + term.length), after: text.slice(at + term.length, at + 90) };
}

let loading: Promise<Part[]> | null = null;
/** The search text, fetched once when someone first reaches for the search. */
export function loadParts(): Promise<Part[]> {
  loading ??= fetch("/docs/search.json").then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Part[]>; });
  loading.catch(() => { loading = null; });
  return loading;
}
