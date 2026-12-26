import "./developers.css";
import { useRef, useState, type KeyboardEvent } from "react";
import { useCopy } from "../components/CopyCommand";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

const WAYS = [
  { name: "Command line", text: "Start a task, wait for it and read what it cost", code: `ubyss login --url http://localhost:8787 --token <token>\nubyss run "Research Brief" research-brief --brief topic="Water" --wait\nubyss export "Research Brief" --out research.json` },
  { name: "MCP", text: "Offer a workflow as a tool, and any AI app that speaks MCP can call it", code: `POST https://ubyss.example.com/v1/mcp/<workspace>\nAuthorization: Bearer <token>` },
  { name: "Chat box", text: "Put a workflow behind a chat on your own site with one line", code: `<script\n  src="https://ubyss.example.com/embed/chat.js"\n  data-chat="https://ubyss.example.com/c/<token>"\n  defer></script>` },
  { name: "Claude Code and Codex", text: "Add the Ubyss plugin, then ask your agent to build, start and check tasks for you", code: `> Connect to Ubyss\n> Build a workflow that researches a topic and waits for my approval\n> What is waiting on me?` },
];

export function DevelopersHero() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mascot = useRef<MascotHandle>(null);
  const { copy, label } = useCopy();
  const way = WAYS[at]!;
  const go = (i: number) => { const next = (i + WAYS.length) % WAYS.length; setAt(next); mascot.current?.hop(); return next; };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") tabs.current[go(at + 1)]?.focus();
    if (e.key === "ArrowLeft") tabs.current[go(at - 1)]?.focus();
  };
  return (
    <section className="hero dev-hero bg-violet">
      <div className="wrap">
        <div className="split"><div><h1 className="h1">Call your workflows from anywhere</h1><p className="lead">A workflow in Ubyss is also a command, a tool for other AI apps and a chat box</p></div><MascotDisc ref={mascot} look="computer" fill="#ffcf39" /></div>
        <div className="panel term">
          <div className="term-tabs" role="tablist" aria-label="Ways to call a workflow" onKeyDown={onKey}>{WAYS.map((w, i) => <button key={w.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`way-${i}`} aria-selected={i === at} aria-controls="way" tabIndex={i === at ? 0 : -1} onClick={() => go(i)}>{w.name}</button>)}</div>
          <div className="term-body" role="tabpanel" id="way" aria-labelledby={`way-${at}`}><p>{way.text}</p><pre tabIndex={0}>{way.code}</pre><button type="button" className="btn dark" onClick={() => copy(way.code)}><span aria-live="polite">{label}</span></button></div>
        </div>
      </div>
    </section>
  );
}
