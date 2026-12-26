import "./connections.css";
import { useRef, useState } from "react";
import { Logo } from "../components/Logo";
import type { LogoName } from "../data/logos";
import { LOOKS, type LookName } from "../mascot/looks";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

type Move = "spin" | "hop" | "tilt" | "slide" | "fly" | "fold";
const DEEP: { name: string; does: string; look: LookName; logo: LogoName; move: Move; x: number; y: number }[] = [
  { name: "Claude", does: "writes and reasons", look: "wizard", logo: "claude", move: "spin", x: 2, y: 60 },
  { name: "Ollama", does: "runs on your machine", look: "computer", logo: "ollama", move: "hop", x: 21, y: 0 },
  { name: "Gmail", does: "sends when allowed", look: "headphones", logo: "gmail", move: "fold", x: 42, y: 70 },
  { name: "GitHub", does: "starts from an issue", look: "hardhat", logo: "github", move: "tilt", x: 62, y: 10 },
  { name: "n8n", does: "runs your automations", look: "lightning", logo: "n8n", move: "slide", x: 84, y: 60 },
  { name: "Slack", does: "brings approvals to chat", look: "puppy", logo: "slack", move: "spin", x: 9, y: 300 },
  { name: "Google Sheets", does: "reads and fills rows", look: "bowler", logo: "sheets", move: "fold", x: 30, y: 260 },
  { name: "MCP servers", does: "add any tool", look: "dino", logo: "mcp", move: "slide", x: 51, y: 320 },
  { name: "Telegram", does: "answers in the thread", look: "rabbit", logo: "telegram", move: "fly", x: 70, y: 270 },
  { name: "Your own agent", does: "joins as a step", look: "astronaut", logo: "agent", move: "hop", x: 86, y: 320 },
];

export function ConnectionsDeep() {
  const [lit, setLit] = useState(0);
  const cast = useRef<(MascotHandle | null)[]>([]);
  const light = (i: number) => { if (i === lit) return; setLit(i); cast.current[i]?.hop(); };
  return (
    <section className="hero deep-hero on-dark">
      <div className="wrap">
        <h1 className="h1" style={{ maxWidth: 1000 }}>What you connect lives down here</h1>
        <p className="lead">Shine a light on one</p>
        <p className="phone-only deep-now" aria-live="polite">{DEEP[lit]!.name} {DEEP[lit]!.does}</p>
        <div className="deeps">
          {DEEP.map((d, i) => (
            <button key={d.name} type="button" className={`deep ${i === lit ? "lit" : ""}`} style={{ "--x": `${d.x}%`, "--y": `${d.y}px` } as React.CSSProperties} aria-pressed={i === lit} onClick={() => { light(i); if (i === lit) cast.current[i]?.cheer(); }} onMouseEnter={() => light(i)} onFocus={() => light(i)}>
              <span className="deep-art">
                <MascotDisc ref={(m) => { cast.current[i] = m; }} look={i === lit ? d.look : null} fill={LOOKS[d.look].bg} discOpacity={i === lit ? 1 : 0} />
                <span className={`badge m-${d.move}`}><Logo name={d.logo} /></span>
              </span>
              <span className="deep-name">{d.name}</span><span className="deep-does">{d.does}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
