import "./product.css";
import { useId, useRef, useState, type ReactNode } from "react";
import { Rail, type StepState } from "../components/Rail";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { useFrame } from "../mascot/useFrame";

const WAVE = `M0 24 Q90 0 180 24 ${Array.from({ length: 15 }, (_, i) => `T${360 + i * 180} 24`).join(" ")} V48 H0 Z`;
export function Wave({ color, moving = false }: { color: string; moving?: boolean }) {
  return <svg className={`wave ${moving ? "moving" : ""}`} viewBox="0 0 2880 48" preserveAspectRatio="none" aria-hidden="true"><path fill={color} d={WAVE} /></svg>;
}

const COLORS = ["", "#3a62c8", "#24479f", "#1d3a8a", "#0f1b3d"];
function Station({ n, id, title, text, children }: { n: number; id: string; title: string; text: string; children: ReactNode }) {
  return (
    <section id={id} data-station={n} className={`station station-${n} on-dark`}>
      <Wave color={COLORS[n]!} moving={n === 1} />
      <div className="wrap"><div className="dive-copy"><h2 className="h2">{title}</h2><p className="lead">{text}</p><div className="panel">{children}</div></div></div>
    </section>
  );
}

const STEPS = [["Search", "Web search", "$0.01"], ["Research", "Claude", "$0.08"], ["Draft", "Llama on your own computer", "$0.00"], ["Check", "Claude", "$0.12"]];
const TEAMS = [["Research desk", "$18.40", 74], ["Support", "$12.10", 48], ["Content", "$6.30", 25]] as const;
const GLASS = ["#eaf1ff", "#cfe0ff", "#9db4f0", "#8deac5", "#9db4f0"];

export function ProductDive() {
  const [at, setAt] = useState(0);
  const [topic, setTopic] = useState("Heat pumps for small offices");
  const [answer, setAnswer] = useState<"approved" | "changes" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const bell = useRef<HTMLDivElement>(null);
  const bubbles = useRef<SVGGElement>(null);
  const diver = useRef<MascotHandle>(null);
  const motion = useRef({ last: null as number | null, speed: 0, swing: 0 }).current;
  const glass = useId();
  const approved = answer === "approved";

  // The bell hangs still while the page moves past it, so the page's speed is what makes it swing.
  useFrame(root, (t, { still }) => {
    if (!root.current || !bell.current) return;
    const top = root.current.getBoundingClientRect().top, moved = motion.last === null ? 0 : top - motion.last;
    motion.last = top;
    motion.speed = (motion.speed + moved * 0.05 - motion.swing * 0.035) * 0.94;
    motion.swing = Math.max(-7, Math.min(7, motion.swing + motion.speed * 0.35));
    bell.current.style.transform = still ? "none" : `rotate(${motion.swing + 0.7 * Math.sin(t * 0.9)}deg) translateY(${5 * Math.sin(t * 1.5)}px)`;
    const box = bell.current.getBoundingClientRect(), middle = box.top + box.height * 0.45;
    let next = 0;
    root.current.querySelectorAll<HTMLElement>("[data-station]").forEach((s) => { if (s.getBoundingClientRect().top < middle) next = Number(s.dataset.station); });
    if (next !== at) { setAt(next); diver.current?.hop(); }
    [...(bubbles.current?.children ?? [])].forEach((b, i) => {
      const p = (t * 0.22 + i / 6) % 1;
      b.setAttribute("cx", `${(i % 2 ? 372 : 28) + 14 * Math.sin(t * 1.6 + i * 2)}`);
      b.setAttribute("cy", `${330 - 330 * p}`);
      b.setAttribute("opacity", `${still || at === 0 ? 0 : 0.7 * Math.sin(Math.PI * p)}`);
    });
  });

  const done = [0, 1, 3, approved ? 4 : 3, 4][at]!;
  const looks: (LookName | null)[] = [null, "computer", "detective", approved ? "star" : "headphones", "bowler"];
  const rail = [0, 1, 2, 3].map((i): StepState => (i < done ? "done" : at === 3 && i === 3 ? "waiting" : "todo"));

  return (
    <div ref={root} className="dive">
      <div className="bell-lane" aria-hidden="true"><div className="bell-col"><div>
        <div ref={bell} className="bell">
          <div className="bell-rope" />
          <svg viewBox="0 0 400 420">
            <g ref={bubbles} fill="none" stroke="#fff" strokeWidth="3">{[6, 9, 4, 7, 5, 8].map((r) => <circle key={r} r={r} opacity="0" />)}</g>
            <g stroke="#101014" strokeWidth="5" strokeLinejoin="round">
              <rect x="152" y="366" width="96" height="36" rx="8" fill="#C98A12" /><rect x="164" y="16" width="72" height="34" rx="8" fill="#C98A12" />
              <circle cx="200" cy="208" r="172" fill="#FFCF39" /><circle cx="200" cy="208" r="132" className="glass" fill={GLASS[at]} />
            </g>
            <g fill="#101014">{Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6 + 0.26; return <circle key={i} cx={(200 + 152 * Math.cos(a)).toFixed(1)} cy={(208 + 152 * Math.sin(a)).toFixed(1)} r="5" />; })}</g>
            <clipPath id={glass}><circle cx="200" cy="208" r="129" /></clipPath>
            <g clipPath={`url(#${glass})`}>
              <g fill="none" strokeLinecap="round"><path d="M232 276Q282 276 282 226C282 150 200 170 200 40" stroke="#101014" strokeWidth="18" /><path d="M232 276Q282 276 282 226C282 150 200 170 200 40" stroke="#FFF4DE" strokeWidth="10" /></g>
              <Mascot ref={diver} look={looks[at]} face={at === 3 && approved ? "happy" : "open"} tail={false} x="66" y="70" width="266" height="312" />
            </g>
            <path d="M112 150A106 106 0 0 1 160 106" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".8" />
          </svg>
          <div className="panel bell-card"><Rail states={rail} /><div><span>{["Ready to dive", "Brief", "Drafting", approved ? "Approved" : "Waiting on you", "Finished"][at]}</span><span className="mono muted">{at < 2 ? "$0.00" : "$0.21"} of $1.00</span></div></div>
        </div>
      </div></div></div>

      <section data-station={0} className="dive-top">
        <div className="wrap"><div className="dive-copy">
          <h1 className="h1">Follow your AI all the way down</h1>
          <p className="lead">Ubyss runs your models, agents and tools as one task. You see each step and what it cost, and you choose where it stops for your approval</p>
          <div className="row"><a href="/get" className="btn navy">Get Ubyss</a><a href="#brief" className="btn text">Follow a task down</a></div>
        </div></div>
      </section>
      <Station n={1} id="brief" title="Say what you need" text="Type it or dictate it. You see a rough price before anything runs">
        <div className="pad"><label htmlFor="need">What should the brief cover?</label><input id="need" value={topic} maxLength={80} onChange={(e) => setTopic(e.target.value)} /><div className="between" style={{ alignItems: "center" }}><span className="mono muted" style={{ fontSize: 13 }}>≈ $0.15–$0.30 rough</span><a href="#steps" className="btn navy">Start the task</a></div></div>
      </Station>
      <Station n={2} id="steps" title="Every step says who did it" text="Mix a hosted model, a local one and your own tools in one task. Each line shows its own cost">
        {STEPS.map(([name, who, cost]) => (
          <div key={name} className="step-line"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4CC38A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Done"><path d="M20 6 9 17l-5-5" /></svg><span>{name}</span><span className="muted">{who}</span><span className="mono muted">{cost}</span></div>
        ))}
      </Station>
      <Station n={3} id="review" title="It stops and waits for you" text="Approve it, or say what to change. Only the steps that change run again">
        <div className="pad">
          <div className="between"><span>{topic.trim() || "Untitled brief"}</span><span aria-live="polite" style={{ color: approved ? "var(--done)" : "var(--waiting)" }}>{approved ? "Approved" : answer === "changes" ? "Draft runs again" : "Waiting on you"}</span></div>
          <p className="quote">The draft is ready: 640 words, five sources and a price table. Sources older than 2023 were left out</p>
          <div className="row" style={{ gap: 8 }}><button type="button" className="btn navy" onClick={() => { setAnswer("approved"); diver.current?.hop(); }}>{approved ? "Approved" : "Approve"}</button><button type="button" className="btn dark" onClick={() => setAnswer("changes")}>Ask for changes</button></div>
        </div>
      </Station>
      <Station n={4} id="spend" title="Spending stops where you say" text="Set a limit per task, workspace or connection. The likely cost is checked before each step runs">
        <div className="pad">
          <div className="between"><span className="muted">Spend this month, sample team</span><span className="mono" style={{ fontSize: 24 }}>$36.80</span></div>
          <div className="pad" style={{ padding: 0 }}>{TEAMS.map(([name, cost, w]) => <div key={name} className="team-bar"><span>{name}</span><i style={{ "--w": `${w}%` } as React.CSSProperties} /><span className="mono">{cost}</span></div>)}</div>
          <div className="mono muted" style={{ paddingTop: 12, borderTop: "1px solid var(--line)", fontSize: 13 }}>Limit $25.00 per workspace</div>
        </div>
      </Station>
    </div>
  );
}
