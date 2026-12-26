import "./home.css";
import { useId, useRef, useState } from "react";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { useFrame } from "../mascot/useFrame";

const RULES = [
  { name: "Allow", hint: "Sends without asking", look: "tennis", face: "happy", color: "#8deac5" },
  { name: "Ask first", hint: "Waits for your yes", look: "headphones", face: "open", color: "#ff707b" },
  { name: "Never", hint: "Cannot send at all", look: "moon", face: "shut", color: "#869fff" },
] as const;

export function HomeRules() {
  const [rule, setRule] = useState(1);
  const [answer, setAnswer] = useState<"sent" | "rejected" | null>(null);
  const guard = useRef<MascotHandle>(null);
  const art = useRef<SVGSVGElement>(null);
  const mail = useRef<SVGGElement>(null);
  const flight = useRef(0);
  const clip = useId();
  const r = RULES[rule]!;
  const sent = rule === 0 || answer === "sent";
  const asking = rule === 1 && answer === null;
  const title = rule === 0 ? "Sent" : rule === 2 ? "Blocked" : answer === "sent" ? "Approved and sent" : answer === "rejected" ? "Rejected, not sent" : "Send this email?";

  // The envelope hangs on the tail, or flies off once a rule or a person lets it go.
  useFrame(art, (t, { still }) => {
    const to = sent ? 1 : 0;
    flight.current = still ? to : flight.current + (to - flight.current) * (sent ? 0.045 : 0.14);
    const p = flight.current, sway = still ? 0 : 4 * Math.sin(t * 2.2);
    mail.current?.setAttribute("transform", `translate(${322 + 300 * p + sway} ${148 - 330 * Math.sin(p * 1.5) + sway}) rotate(${8 + 30 * p + sway} 60 40) scale(${1 - 0.35 * p})`);
    mail.current?.setAttribute("opacity", `${p > 0.82 ? Math.max(0, (0.97 - p) / 0.15) : 1}`);
  });

  return (
    <section className="band bg-ink on-dark rules">
      <div className="wrap split middle">
        <div>
          <h2 className="h2">You decide what it may touch</h2>
          <p className="lead">App actions that change something wait for a person until you allow them. Set a rule for any connection or tool, like this email</p>
          <div className="picker-list three-up" role="group" aria-label="Send email with Gmail">
            {RULES.map((x, i) => (
              <button key={x.name} type="button" className="pick" aria-pressed={i === rule} onClick={() => { setRule(i); setAnswer(null); guard.current?.hop(); }}><b>{x.name}</b><span>{x.hint}</span></button>
            ))}
          </div>
        </div>
        <div className="rules-art">
          <svg ref={art} viewBox="0 0 560 520" role="img" aria-label="The mascot holding an email">
            <circle cx="250" cy="280" r="224" fill={r.color} className="disc-fill" />
            <clipPath id={clip}><path d="M-40 -60H600V280H474A224 224 0 0 1 26 280H-40Z" /></clipPath>
            <g clipPath={`url(#${clip})`}><Mascot ref={guard} look={r.look} face={answer === "rejected" ? "shut" : answer === "sent" ? "happy" : r.face} x="50" y="56" width="420" height="492" /></g>
            <g ref={mail} transform="translate(322 148)"><rect width="120" height="80" rx="8" fill="#FFF4DE" stroke="#101014" strokeWidth="5" /><path d="M5 8 60 48 115 8" fill="none" stroke="#101014" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
          </svg>
          <div className="mail" aria-live="polite">
            <strong style={{ fontWeight: 500 }}>{title}</strong><p>Reply to Priya, order 4412</p>
            {asking && <div className="row"><button type="button" className="btn navy" onClick={() => { setAnswer("sent"); guard.current?.hop(); }}>Approve</button><button type="button" className="btn pale" onClick={() => setAnswer("rejected")}>Reject</button></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
