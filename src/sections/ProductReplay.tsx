import "./product.css";
import { useRef, useState } from "react";
import type { LookName } from "../mascot/looks";
import { Mascot, type Face } from "../mascot/Mascot";
import { useFrame } from "../mascot/useFrame";

const STEPS: { name: string; from: number; to: number; note: string; cost: number; look: LookName; face: Face }[] = [
  { name: "Search", from: 0, to: 14, note: "Found 8 sources on heat pumps for small offices", cost: 0.01, look: "detective", face: "open" },
  { name: "Notes", from: 14, to: 38, note: "Kept 5 sources, dropped 3 that were older than 2023", cost: 0.08, look: "headphones", face: "open" },
  { name: "Draft", from: 38, to: 64, note: "Wrote 640 words with a price table", cost: 0.12, look: "computer", face: "open" },
  { name: "Review", from: 64, to: 90, note: "Waited 6 minutes for a person, then approved", cost: 0, look: "moon", face: "shut" },
  { name: "Send", from: 90, to: 100, note: "Sent to the client from Gmail", cost: 0, look: "star", face: "happy" },
];

export function ProductReplay() {
  const [pos, setPos] = useState(52);
  const wrap = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const x = useRef(52);
  const at = pos >= 100 ? STEPS.length - 1 : STEPS.findIndex((s) => pos < s.to);
  const step = STEPS[at]!;
  const soFar = STEPS.reduce((sum, s) => sum + s.cost * Math.max(0, Math.min(1, (pos - s.from) / (s.to - s.from))), 0);

  // The rider leans into the drag.
  useFrame(wrap, (_, { still }) => {
    const before = x.current;
    x.current = still ? pos : before + (pos - before) * 0.2;
    if (rider.current) { rider.current.style.left = `${x.current}%`; rider.current.style.transform = `rotate(${Math.max(-14, Math.min(14, (x.current - before) * 9))}deg)`; }
  });

  return (
    <section className="band bg-pale-blue replay">
      <div className="wrap">
        <div className="split"><h2 className="h2">Read any task back, step by step</h2><p className="lead">Ubyss keeps a timeline with every step, retry and cost. Drag along this sample to see one</p></div>
        <div ref={wrap} className="track-wrap">
          <div ref={rider} className="rider"><Mascot look={step.look} face={step.face} viewBox="-14 -2 140 154" /></div>
          <div className="track">
            {STEPS.map((s, i) => <span key={s.name} style={{ flex: s.to - s.from }} className={i === at ? "now" : i < at ? "past" : ""} />)}
            <div className="head" style={{ left: `${pos}%` }} />
            <input type="range" min={0} max={100} step={0.5} value={pos} aria-label="Position in the sample task" aria-valuetext={`${step.name}: ${step.note}`} onChange={(e) => setPos(+e.target.value)} />
          </div>
          <div className="track-names" aria-hidden="true">{STEPS.map((s, i) => <span key={s.name} style={{ flex: s.to - s.from }} className={i === at ? "now" : ""}>{s.name}</span>)}</div>
          <div className="split"><p className="track-note">{step.note}</p><div className="so-far"><span>Spent so far</span><span className="mono">${soFar.toFixed(2)}</span></div></div>
        </div>
      </div>
    </section>
  );
}
