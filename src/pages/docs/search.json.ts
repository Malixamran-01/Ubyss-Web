import { getCollection, render } from "astro:content";
import type { Part } from "../../lib/search";

/** Markdown to plain words, for the search. */
const words = (md: string) => md
  .replace(/<[^>]+>/g, " ").replace(/^```.*$/gm, " ").replace(/^\|[\s|:-]+\|$/gm, " ")
  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/^\s*(?:[-*>]|\d+\.)\s+/gm, "").replace(/\*\*|`|\|/g, " ").replace(/\s+/g, " ").trim();

export async function GET() {
  const parts: Part[] = [];
  for (const entry of (await getCollection("docs")).sort((a, b) => a.data.order - b.data.order)) {
    const { headings } = await render(entry);
    const at = { slug: entry.id, title: entry.data.title, group: entry.data.group, look: entry.data.look };
    // Headings inside code blocks are not headings, so hide them before splitting.
    const [opening, ...rest] = (entry.body ?? "").replace(/^```[\s\S]*?^```/gm, (code) => code.replace(/^#/gm, " #")).split(/^#{2,3} .+$/m);
    parts.push({ ...at, heading: "", id: "", words: entry.data.words, text: `${entry.data.summary}. ${words(opening ?? "")}` });
    if (rest.length !== headings.length) throw new Error(`${entry.id}: ${rest.length} parts but ${headings.length} headings`);
    rest.forEach((text, i) => parts.push({ ...at, heading: headings[i]!.text, id: headings[i]!.slug, words: "", text: words(text) }));
  }
  return new Response(JSON.stringify(parts), { headers: { "content-type": "application/json" } });
}
