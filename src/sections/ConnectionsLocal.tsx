import "./connections.css";
import { useEffect, useState } from "react";
import { MascotDisc } from "../mascot/Mascot";
import { prefersStill } from "../mascot/useFrame";

const CHECKS = ["Graphics card found", "Driver", "Engine for this card", "Its libraries", "Loading a model", "Starting it", "A real answer"];
const PLANS = [["ChatGPT", "when Ubyss runs on your own computer"], ["Claude Code", "signed in on your computer"], ["Codex", "signed in on your computer"], ["GitHub Copilot", "signed in on your computer"]];

export function ConnectionsLocal() {
  const [done, setDone] = useState<number | null>(null);
  const running = done !== null && done < CHECKS.length;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setDone((done ?? 0) + 1), prefersStill() ? 0 : 420);
    return () => clearTimeout(timer);
  }, [done, running]);
  const passed = done === CHECKS.length;
  return (
    <>
      <section className="band bg-orange">
        <div className="wrap local">
          <div>
            <h2 className="h2">Run models on your own computer</h2>
            <p className="lead">Ubyss finds the models you already have, suggests ones that fit your machine and downloads them. Nothing leaves the computer, and calls cost nothing</p>
            <div style={{ width: "min(100%, 240px)", marginTop: 40 }}><MascotDisc look="computer" fill="#fff4de" face={passed ? "happy" : "open"} /></div>
          </div>
          <div className="panel checkup">
            <div className="checkup-top"><span aria-live="polite">{passed ? "Ready to use" : running ? "Checking" : "Check this computer"}</span><button type="button" className="btn navy" disabled={running} onClick={() => setDone(0)}>{passed ? "Run it again" : "Try a sample check"}</button></div>
            <ol>{CHECKS.map((c, i) => {
              const ok = done !== null && i < done;
              return <li key={c} className={ok || i === done ? "on" : ""}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ok ? "#4CC38A" : "#5b5b63"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ok ? <path d="M20 6 9 17l-5-5" /> : <path d="M6 12h12" />}</svg>{c}<span className="mono">{ok ? "works" : i === done ? "checking" : ""}</span></li>;
            })}</ol>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div><h2 className="h2">Use the plan you already pay for</h2><p className="lead">Sign in with your own subscription and skip the API key. Only tasks you start will use it</p></div>
          <div className="ruled">{PLANS.map(([a, b]) => <div key={a} className="plan"><b>{a}</b><span>{b}</span></div>)}</div>
        </div>
      </section>
    </>
  );
}
