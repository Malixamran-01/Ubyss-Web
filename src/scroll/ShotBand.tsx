import { useRef } from "react";
import type { LookName } from "../mascot/looks";
import { AppWindow, Perch, Shot, type ShotName } from "./Shot";
import { useProgress } from "./useProgress";

/** A real screen that grows to full size as it scrolls into view. */
export function ShotBand({ title, text, shot, ground, look }: { title: string; text: string; shot: ShotName; ground: string; look: LookName }) {
  const section = useRef<HTMLElement>(null);
  useProgress(section, "passing");
  return (
    <section ref={section} className={`band shot-band bg-${ground}`}>
      <div className="wrap">
        <div className="split"><h2 className="h2">{title}</h2><p className="lead">{text}</p></div>
        <div className="shot-grow"><AppWindow><Shot name={shot} /></AppWindow><Perch look={look} /></div>
        <p className="shot-note">Ubyss, with sample data</p>
      </div>
    </section>
  );
}
