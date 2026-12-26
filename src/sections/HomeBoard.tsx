import "./home.css";
import { useEffect, useRef, useState } from "react";
import { Logo } from "../components/Logo";
import { Rail, type StepState } from "../components/Rail";
import type { LogoName } from "../data/logos";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { now, prefersStill, useFrame } from "../mascot/useFrame";

const KIT: { name: string; logo: LogoName | null; kind: string; steps: [string, number][] }[] = [
  { name: "Claude", logo: "claude", kind: "Model, billed to your key", steps: [["Read the brief", 0.01], ["Take notes", 0.08], ["Write the draft", 0.12]] },
  { name: "Ollama", logo: "ollama", kind: "Model on your own computer", steps: [["Read the ticket", 0], ["Pick a category", 0], ["Write the reply", 0]] },
  { name: "Groq", logo: null, kind: "Model, with a free plan", steps: [["Read the feed", 0], ["Pick five stories", 0], ["Write a line on each", 0]] },
  { name: "GitHub", logo: "github", kind: "Starts a task from an issue", steps: [["Read issue 218", 0], ["Find the file", 0.03], ["Suggest a fix", 0.14]] },
  { name: "Gmail", logo: "gmail", kind: "Sends when you allow it", steps: [["Find the thread", 0], ["Write the reply", 0.03], ["Check the tone", 0.01]] },
  { name: "Slack", logo: "slack", kind: "Approve from the channel", steps: [["Read the message", 0], ["Look it up", 0.02], ["Write the answer", 0.03]] },
  { name: "n8n", logo: "n8n", kind: "Runs a workflow you built", steps: [["Fill the inputs", 0.01], ["Run the workflow", 0], ["Read the result", 0.02]] },
  { name: "Google Sheets", logo: "sheets", kind: "Reads and fills rows", steps: [["Fetch 40 rows", 0], ["Check the totals", 0.04], ["Write the summary", 0.05]] },
  { name: "MCP server", logo: "mcp", kind: "Adds any tool you host", steps: [["List the tools", 0], ["Pick one", 0.01], ["Call it", 0]] },
];
const DONE = 3;

export function HomeBoard() {
  const [sock, setSock] = useState(0);
  /** -1 while the plug is on its way, then the step that is running, then DONE. */
  const [ran, setRan] = useState(DONE);
  const [aim, setAim] = useState<number | null>(null);
  const operator = useRef<MascotHandle>(null);
  const board = useRef<HTMLDivElement>(null);
  const holes = useRef<(HTMLSpanElement | null)[]>([]);
  const wires = useRef<SVGSVGElement>(null);
  const cord = useRef({ x: 0, y: 0, lane: 0, placed: false, spark: -9 }).current;
  const kit = KIT[sock]!;
  const working = ran >= 0 && ran < DONE;

  useEffect(() => {
    if (ran >= DONE) return;
    const timer = setTimeout(() => {
      if (ran === -1) { cord.spark = now(); operator.current?.hop(); }
      setRan(ran + 1);
    }, prefersStill() ? 0 : ran === -1 ? 420 : 750);
    return () => clearTimeout(timer);
  }, [ran, sock, cord]);

  // The mascot's tail is the patch cord: it reaches for the socket under the pointer and sags in between.
  useFrame(board, (t, { still }) => {
    const desk = operator.current?.svg?.ownerSVGElement;
    if (!board.current || !wires.current || !desk) return;
    const frame = board.current.getBoundingClientRect();
    const middle = (i: number) => { const r = holes.current[i]!.getBoundingClientRect(); return [r.left - frame.left + r.width / 2, r.top - frame.top + r.height / 2] as const; };
    let [toX, toY] = middle(sock);
    if (aim !== null && aim !== sock && ran === DONE) { const [ax, ay] = middle(aim); toX += (ax - toX) * 0.22; toY += (ay - toY) * 0.22 - 14; }
    if (!cord.placed || still) { cord.x = toX; cord.y = toY; cord.placed = true; }
    cord.x += (toX - cord.x) * 0.16;
    cord.y += (toY - cord.y) * 0.16;
    const { x, y } = cord, m = desk.getBoundingClientRect(), k = m.width / 140;
    const fromX = m.left - frame.left + 109 * k, fromY = m.top - frame.top + 106 * k, dx = x - fromX, dy = y - fromY;
    const sag = 40 + Math.hypot(dx, dy) * 0.16 + (still ? 0 : 5 * Math.sin(t * 1.7));
    const angle = Math.atan2(fromY + dy * 0.7 + sag - y, fromX + dx * 0.72 - x);
    // On a phone the cord runs up the gap between two columns, so it never covers a socket's name.
    const narrow = frame.width < 500, sockets = holes.current[0]!.closest(".sockets")!.getBoundingClientRect();
    const gap = sockets.left - frame.left + 8 + ((sockets.width - 16) / 3) * (sock % 3 === 2 ? 2 : 1), low = sockets.bottom - frame.top - 10;
    cord.lane = cord.lane && !still ? cord.lane + (gap - cord.lane) * 0.16 : gap;
    const path = narrow ? `M${fromX} ${fromY}C${fromX} ${low + 10} ${fromX} ${low} ${(fromX + cord.lane) / 2} ${low}S${cord.lane} ${low} ${cord.lane} ${low - 20}L${cord.lane} ${Math.min(y + 22, low - 20)}Q${cord.lane} ${y} ${x + (cord.lane > x ? 16 : -16)} ${y}` : `M${fromX} ${fromY}C${fromX + 24 + dx * 0.2} ${fromY + sag * 0.6} ${fromX + dx * 0.72} ${fromY + dy * 0.7 + sag} ${x + 16 * Math.cos(angle)} ${y + 16 * Math.sin(angle)}`;
    const part = <T extends SVGElement>(name: string) => wires.current!.querySelectorAll<T>(`[data-w="${name}"]`);
    part<SVGPathElement>("cord").forEach((p) => p.setAttribute("d", path));
    part("ring").forEach((c) => { c.setAttribute("cx", `${x}`); c.setAttribute("cy", `${y}`); });
    const pulse = part("pulse")[0]!, line = part<SVGPathElement>("cord")[1]!;
    pulse.setAttribute("opacity", working && !still ? "1" : "0");
    if (working && !still) { const at = line.getPointAtLength(line.getTotalLength() * (1 - ((t * 1.33) % 1))); pulse.setAttribute("cx", `${at.x}`); pulse.setAttribute("cy", `${at.y}`); }
    const s = (t - cord.spark) / 0.45, sparks = part("sparks")[0]!;
    sparks.setAttribute("opacity", `${s > 0 && s < 1 && !still ? 1 - s : 0}`);
    sparks.setAttribute("transform", `translate(${x} ${y}) scale(${0.7 + 0.6 * Math.max(0, Math.min(1, s))})`);
  });

  const states: StepState[] = [...kit.steps.map((_, i): StepState => (i < ran ? "done" : i === ran ? "running" : "todo")), ran === DONE ? "waiting" : "todo"];
  const total = kit.steps.slice(0, Math.max(0, ran)).reduce((sum, s) => sum + s[1], 0);

  return (
    <section className="band bg-periwinkle">
      <div className="wrap">
        <div className="split"><h2 className="h2">Plug in the AI you already use</h2><p className="lead">Models, apps and your own agents work in the same task. Pick a socket to run one</p></div>
        <div ref={board} className="panel board">
          <div className="desk">
            <button type="button" aria-label="Make the mascot jump" onClick={() => operator.current?.cheer()}>
              <svg viewBox="-20 0 140 154" aria-hidden="true">
                <circle cx="50" cy="96" r="68" fill={working ? "#869fff" : "#ff707b"} className="disc-fill" />
                <Mascot ref={operator} look={working ? "lightning" : "headphones"} face={working ? "happy" : "open"} tail={false} x="-20" y="0" width="140" height="154" viewBox="-20 0 140 154" />
              </svg>
            </button>
          </div>
          <div className="sockets" role="group" aria-label="Connections">
            {KIT.map((k, i) => (
              <button key={k.name} type="button" className={`sock ${i === sock && ran >= 0 ? "live" : ""}`} aria-pressed={i === sock} onClick={() => { setSock(i); setRan(-1); setAim(null); }} onMouseEnter={() => setAim(i)} onMouseLeave={() => setAim(null)} onFocus={() => setAim(i)} onBlur={() => setAim(null)}>
                {k.name}<span ref={(el) => { holes.current[i] = el; }} className="hole" />
              </button>
            ))}
          </div>
          <div className="board-side">
            <div className="board-name">{kit.logo && <span><Logo name={kit.logo} /></span>}{kit.name}</div>
            <div className="board-kind muted">{kit.kind}</div>
            <Rail states={states} />
            <ul>
              {[...kit.steps.map(([name, cost]) => [name, `$${cost.toFixed(2)}`]), ["Your approval", ""]].map(([name, cost], i) => (
                <li key={name} className={`line ${states[i] === "todo" ? "" : "on"}`}><span>{name}</span><span className="mono">{{ done: cost, running: "running", waiting: "waiting on you", todo: "" }[states[i]!]}</span></li>
              ))}
            </ul>
            <div className="board-total"><span className="muted">Cost of this sample task</span><span className="mono">${total.toFixed(2)}</span></div>
          </div>
          <svg ref={wires} className="wires" aria-hidden="true">
            <path data-w="cord" fill="none" stroke="#0B0B0C" strokeWidth="15" strokeLinecap="round" />
            <path data-w="cord" fill="none" stroke="#FFF4DE" strokeWidth="8" strokeLinecap="round" />
            <circle data-w="pulse" r="7" fill="#3A62C8" stroke="#101014" strokeWidth="3" opacity="0" />
            <circle data-w="ring" cx="-99" r="16" fill="none" stroke="#0B0B0C" strokeWidth="15" />
            <circle data-w="ring" cx="-99" r="16" fill="none" stroke="#FFF4DE" strokeWidth="8" />
            <g data-w="sparks" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" opacity="0"><path d="M0 -34V-46M29 -17 40 -23M29 17 40 23M0 34V46M-29 17 -40 23M-29 -17 -40 -23" /></g>
          </svg>
        </div>
      </div>
    </section>
  );
}
