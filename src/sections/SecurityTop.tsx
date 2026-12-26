import "./security.css";
import { useRef, useState } from "react";
import type { LookName } from "../mascot/looks";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

const COSTUMES: LookName[] = ["crown", "wizard", "cat", "cloud", "moon", "sunrise"];
const RULES = ["Allow", "Ask first", "Never"];
const VERDICTS = [
  { text: "It sends the email", look: "tennis", face: "happy", color: "#8deac5" },
  { text: "It asks you first", look: "headphones", face: "open", color: "#ff707b" },
  { text: "It cannot send", look: "moon", face: "shut", color: "#869fff" },
] as const;

function RuleGroup({ label, value, onPick }: { label: string; value: number; onPick: (i: number) => void }) {
  return <div role="group" aria-label={label}><div className="field-label">{label}</div><div className="three">{RULES.map((r, i) => <button key={r} type="button" aria-pressed={i === value} onClick={() => onPick(i)}>{r}</button>)}</div></div>;
}

export function SecurityTop() {
  const [costume, setCostume] = useState(0);
  const [org, setOrg] = useState(0);
  const [workspace, setWorkspace] = useState(1);
  const keeper = useRef<MascotHandle>(null);
  const judge = useRef<MascotHandle>(null);
  const verdict = VERDICTS[Math.max(org, workspace)]!;
  return (
    <>
      <section className="hero sec-hero bg-navy on-dark">
        <div className="wrap split">
          <div><h1 className="h1">Your server, your keys, your last word</h1><p className="lead">Host Ubyss yourself and your data, files and keys stay on your machine. Only the services you connect receive your work</p><div className="row" style={{ marginTop: 32 }}><a href="/get" className="btn cream big">Get Ubyss</a></div></div>
          <button type="button" className="poke" aria-label="Change the mascot’s costume" onClick={() => { setCostume((costume + 1) % COSTUMES.length); keeper.current?.cheer(1200); }}><MascotDisc ref={keeper} look={COSTUMES[costume]!} fill="#9db4f0" tail /></button>
        </div>
      </section>
      <section className="band bg-yellow">
        <div className="wrap split middle">
          <div>
            <h2 className="h2">The strictest rule wins</h2>
            <p className="lead">Set one rule for everyone and another for a workspace. Try them on “Send email”</p>
            <div className="rule-groups">
              <RuleGroup label="The whole organisation" value={org} onPick={(i) => { setOrg(i); judge.current?.hop(); }} />
              <RuleGroup label="The Support workspace" value={workspace} onPick={(i) => { setWorkspace(i); judge.current?.hop(); }} />
            </div>
          </div>
          <div className="judge"><MascotDisc ref={judge} look={verdict.look} face={verdict.face} fill={verdict.color} /><div className="verdict" aria-live="polite">{verdict.text}</div></div>
        </div>
      </section>
    </>
  );
}
