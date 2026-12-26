import "./usecases.css";
import { useEffect, useRef, useState } from "react";
import { Mascot, MascotDisc, type MascotHandle } from "../mascot/Mascot";
import { prefersStill } from "../mascot/useFrame";

const LETTERS = ["I was charged twice this month", "The export button shows an error", "How do I add a teammate?"];
const TRAYS = [{ name: "Billing", color: "#ffcf39", look: "crown" }, { name: "Bug", color: "#ff92bf", look: "hardhat" }, { name: "Anything else", color: "#8deac5", look: "cat" }] as const;

export function UseCasesSort() {
  const [sent, setSent] = useState<number | null>(null);
  const [landed, setLanded] = useState<number | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const flying = useRef<SVGSVGElement>(null);
  const clerk = useRef<MascotHandle>(null);
  const letters = useRef<(HTMLElement | null)[]>([]);
  const trays = useRef<(HTMLElement | null)[]>([]);
  const clerks = useRef<(MascotHandle | null)[]>([]);
  const flight = useRef<Animation>(undefined);
  useEffect(() => () => flight.current?.cancel(), []);

  const send = (i: number) => {
    flight.current?.cancel();
    setSent(i);
    setLanded(null);
    clerk.current?.hop();
    const land = () => { setLanded(i); clerks.current[i]?.cheer(); };
    const box = area.current!.getBoundingClientRect();
    const middle = (el: Element) => { const r = el.getBoundingClientRect(); return [r.left - box.left + r.width / 2 - 36, r.top - box.top + r.height / 2 - 24] as const; };
    if (prefersStill() || !flying.current) return land();
    const [ax, ay] = middle(letters.current[i]!), [mx, my] = middle(clerk.current!.svg!.ownerSVGElement!), [bx, by] = middle(trays.current[i]!);
    const at = (x: number, y: number, turn: number, opacity: number, scale = 1) => ({ transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale})`, opacity });
    flight.current = flying.current.animate([at(ax, ay, 0, 1), { ...at(mx, my - 110, -10, 1, 1.2), offset: 0.45 }, { ...at(mx, my - 100, 8, 1, 1.2), offset: 0.6 }, at(bx, by, 0, 0, 0.8)], { duration: 1300, easing: "cubic-bezier(0.45,0,0.55,1)" });
    flight.current.onfinish = land;
  };

  return (
    <section className="band">
      <div className="wrap">
        <div className="split"><h2 className="h2">Give it the post, it finds the tray</h2><p className="lead">Support Triage reads each message and picks who should write the reply. Send it one</p></div>
        <div ref={area} className="sort">
          <div className="sort-list">{LETTERS.map((m, i) => <button key={m} ref={(el) => { letters.current[i] = el; }} type="button" className="letter" aria-pressed={i === sent} onClick={() => send(i)}>{m}</button>)}</div>
          <MascotDisc ref={clerk} look="puppy" />
          <div className="sort-list" aria-live="polite">{TRAYS.map((t, i) => (
            <div key={t.name} ref={(el) => { trays.current[i] = el; }} className="tray" style={{ background: t.color }}><Mascot ref={(m) => { clerks.current[i] = m; }} look={t.look} tail={false} viewBox="-8 22 116 106" overflow="hidden" /><div><b>{t.name}</b><span>{landed === i ? "Reply drafted, waiting on you" : "Nothing waiting"}</span></div></div>
          ))}</div>
          <svg ref={flying} className="flying" viewBox="0 0 120 80" aria-hidden="true"><rect x="3" y="3" width="114" height="74" rx="8" fill="#FFF4DE" stroke="#101014" strokeWidth="6" /><path d="M6 9 60 48 114 9" fill="none" stroke="#101014" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
    </section>
  );
}
