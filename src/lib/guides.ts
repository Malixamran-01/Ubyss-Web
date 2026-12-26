import { getCollection } from "astro:content";
import type { LookName } from "../mascot/looks";

export const GROUPS = ["Start here", "Build", "Run"] as const;
export interface Guide { slug: string; title: string; summary: string; group: string; look: LookName; words: string }

/** Every guide, in reading order. */
export async function guides(): Promise<Guide[]> {
  const all = await getCollection("docs");
  return all.sort((a, b) => a.data.order - b.data.order).map(({ id, data }) => ({ slug: id, title: data.title, summary: data.summary, group: data.group, look: data.look as LookName, words: data.words }));
}
