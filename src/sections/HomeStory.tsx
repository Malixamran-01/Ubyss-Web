import { useRef, useState } from "react";
import type { LookName } from "../mascot/looks";
import { AppWindow, Perch, Shot, type ShotName } from "../scroll/Shot";
import { clamp, ease, mix, useProgress } from "../scroll/useProgress";

/** How close the camera is, and the point of the screen it looks at (0 to 1 each way). */
type View = [zoom: number, x: number, y: number];
const STEPS: { title: string; text: string; shot: ShotName; look: LookName; ground: string; from: View; to: View }[] = [
  { title: "Lay out the steps", text: "Give each one a model, an app or an agent. Here a message is sorted, then sent down the right branch", shot: "editor", look: "hardhat", ground: "var(--violet)", from: [1.5, 0.3, 0.45], to: [1, 0.5, 0.5] },
  { title: "Watch it run", text: "The task moves across the map. Each step shows who has it, what came out and what it cost", shot: "map", look: "detective", ground: "var(--mint)", from: [1, 0.5, 0.5], to: [1.45, 0.72, 0.5] },
  { title: "Say yes before it leaves", text: "Drafts wait for you in one place. Approve, ask for changes, or open the whole task", shot: "inbox", look: "headphones", ground: "var(--pink)", from: [1.45, 0.75, 0.3], to: [1, 0.5, 0.5] },
  { title: "Know what it cost", text: "Spending by day, by workspace and by connection, counted from every call", shot: "insights", look: "bowler", ground: "var(--sky)", from: [1, 0.5, 0.5], to: [1.35, 0.65, 0.45] },
];

const slide = (at: number, zoom: number) => clamp(0.5 - at * zoom, 1 - zoom, 0) * 100;

/** One task from start to bill. The page stays put while the app’s screens change and the camera moves. */
export function HomeStory() {
  const section = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [step, setStep] = useState(0);

  useProgress(section, "pinned", (p, { still }) => {
    const at = p * STEPS.length, now = Math.min(STEPS.length - 1, Math.floor(at + 0.12));
    if (now !== step) setStep(now);
    const phone = window.innerWidth <= 640;
    STEPS.forEach(({ from, to }, i) => {
      const layer = layers.current[i];
      if (!layer) return;
      const come = i === 0 ? 1 : still ? +(now >= i) : ease((at - i + 0.24) / 0.24);
      layer.style.transform = `translateY(${(1 - come) * 101}%)`;
      layer.style.visibility = come > 0 && (i === STEPS.length - 1 || at < i + 1.05) ? "visible" : "hidden";
      const k = still || phone ? 0.5 : ease((at - i) / 0.76), zoom = still || phone ? 1 : mix(from[0], to[0], k);
      const picture = layer.firstElementChild as HTMLElement;
      picture.style.transform = `translate(${slide(mix(from[1], to[1], k), zoom)}%, ${slide(mix(from[2], to[2], k), zoom)}%) scale(${zoom})`;
    });
  });

  return (
    <section ref={section} className="story" style={{ background: STEPS[step]!.ground }}>
      <div className="story-stage">
        <div className="wrap">
          <div>
            <div className="story-rail" aria-hidden="true">{STEPS.map((s, i) => <span key={s.shot}><i style={{ "--i": i } as React.CSSProperties} /></span>)}</div>
            <div className="story-text">
              {STEPS.map((s, i) => <div key={s.shot} className={i === step ? "on" : i < step ? "past" : ""}><h2 className="h2">{s.title}</h2><p className="lead">{s.text}</p></div>)}
            </div>
          </div>
          <div className="story-window">
            <Perch look={STEPS[step]!.look} />
            <AppWindow>{STEPS.map((s, i) => <div key={s.shot} ref={(el) => { layers.current[i] = el; }} className="story-layer" style={i ? { transform: "translateY(101%)" } : undefined}><Shot name={s.shot} /></div>)}</AppWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
