import "./workflows.css";
import { useRef, useState } from "react";
import { Mascot, type MascotHandle } from "../mascot/Mascot";

const KINDS = [
  { name: "Model", does: "writes, reads or decides", color: "#3a62c8", text: "#fff" },
  { name: "Look up", does: "searches your notes", color: "#8deac5" },
  { name: "Built-in agent", does: "uses tools until it’s done", color: "#b99bfa" },
  { name: "Outside agent", does: "Claude Code, Codex and others", color: "#65bafa" },
  { name: "App action", does: "sends, files or updates", color: "#ff793c" },
  { name: "Code", does: "runs your JavaScript", color: "#fff4de" },
  { name: "If", does: "takes one path or another", color: "#ffcf39" },
  { name: "Wait", does: "for a time or a signal", color: "#9db4f0" },
  { name: "Ask someone", does: "outside your team", color: "#ff707b" },
  { name: "Approval", does: "waits for a person", color: "#ff92bf" },
];
const APPROVAL = 9;
const MOST = 8;
const BLOCK = 53;

export function WorkflowStack() {
  const [stack, setStack] = useState([1, 0, APPROVAL]);
  const mason = useRef<MascotHandle>(null);
  const change = (next: number[]) => { setStack(next); mason.current?.hop(); };
  const full = stack.length >= MOST;
  return (
    <section className="hero stack-hero bg-yellow">
      <div className="wrap split">
        <div>
          <h1 className="h1">Stack up the steps</h1>
          <p className="lead">Each block is one step in a workflow. Save it, and anyone on the team can run it again</p>
          <div className="kinds" role="group" aria-label="Add a step">
            {KINDS.map((k, i) => <button key={k.name} type="button" className="kind" disabled={full} onClick={() => change([...stack, i])}><b>{k.name}</b><span>{k.does}</span></button>)}
          </div>
          <div className="row" style={{ marginTop: 16 }}>
            <button type="button" className="btn cream" disabled={stack.length < 2} onClick={() => change(stack.slice(0, -1))}>Take one off</button>
            <span aria-live="polite">{full ? "8 steps, the most this demo holds" : `${stack.length} ${stack.length === 1 ? "step" : "steps"}${stack.includes(APPROVAL) ? "" : ", no approval yet"}`}</span>
          </div>
        </div>
        <div className="tower">
          <div className="tower-top" style={{ transform: `translateY(${-(stack.length * BLOCK + 1)}px)` }}><Mascot ref={mason} look="hardhat" viewBox="-14 -2 140 152" /></div>
          <ol aria-label="Your workflow">{stack.map((k, i) => <li key={i} style={{ background: KINDS[k]!.color, color: KINDS[k]!.text }}>{KINDS[k]!.name}<span className="mono">{i + 1}</span></li>)}</ol>
        </div>
      </div>
    </section>
  );
}
