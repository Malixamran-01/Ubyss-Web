import "./home.css";
import { useEffect, useRef, useState } from "react";
import { Logo } from "../components/Logo";
import { Rail, type StepState } from "../components/Rail";
import type { LogoName } from "../data/logos";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { prefersStill } from "../mascot/useFrame";

type Who = LogoName | "search" | "code" | "you";
type Step = [name: string, who: string, mark: Who, cost: number];
const JOBS: { name: string; short: string; look: LookName; color: string; steps: Step[] }[] = [
  { name: "Write a research brief", short: "Research", look: "detective", color: "#ff707b", steps: [["Search", "Web search", "search", 0.01], ["Take notes", "Ollama", "ollama", 0], ["Write the draft", "Claude", "claude", 0.12], ["Review", "You", "you", 0]] },
  { name: "Answer a customer", short: "Support", look: "headphones", color: "#ffcf39", steps: [["Sort the ticket", "Ollama", "ollama", 0], ["Find the order", "Google Sheets", "sheets", 0], ["Write the reply", "Claude", "claude", 0.03], ["Approve and send", "You", "you", 0]] },
  { name: "Plan a week of posts", short: "Posts", look: "beret", color: "#ff92bf", steps: [["Pick five topics", "Ollama", "ollama", 0], ["Write the posts", "Claude", "claude", 0.11], ["Schedule them", "n8n", "n8n", 0], ["Review", "You", "you", 0]] },
  { name: "Fix a GitHub issue", short: "Code", look: "hardhat", color: "#8deac5", steps: [["Read the issue", "GitHub", "github", 0], ["Change the code", "Your own agent", "agent", 0.34], ["Run the tests", "Code", "code", 0], ["Review", "You", "you", 0]] },
  { name: "Report the numbers", short: "Reports", look: "bowler", color: "#65bafa", steps: [["Fetch the sheet", "Google Sheets", "sheets", 0], ["Check the totals", "Code", "code", 0], ["Write the summary", "Claude", "claude", 0.05], ["Approve", "You", "you", 0]] },
];
const LAST = 3;
const MARKS: Record<string, string> = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
  code: "m16 18 6-6-6-6M8 6l-6 6 6 6",
  you: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
};
function Mark({ who }: { who: Who }) {
  const line = MARKS[who];
  if (!line) return <span className="mark logo"><Logo name={who as LogoName} /></span>;
  return <span className="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={line} /></svg></span>;
}

export function HomeHero() {
  const [job, setJob] = useState(0);
  const [done, setDone] = useState(LAST);
  const [approved, setApproved] = useState(false);
  const [floor, setFloor] = useState(JOBS[0]!.color);
  const mascot = useRef<MascotHandle>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const { look, color, steps } = JOBS[job]!;

  // The steps run one after another, then the last one waits for a person.
  useEffect(() => {
    if (done >= LAST) return;
    const timer = setTimeout(() => setDone(done + 1), prefersStill() ? 0 : done === 0 ? 1200 : 700);
    return () => clearTimeout(timer);
  }, [done, job]);

  // The new job's colour spreads out from behind the mascot.
  useEffect(() => {
    if (color === floor) return;
    if (prefersStill() || !wipe.current) { setFloor(color); return; }
    const spread = wipe.current.animate([{ clipPath: "circle(0% at 45% 62%)" }, { clipPath: "circle(110% at 45% 62%)" }], { duration: 700, easing: "cubic-bezier(0.22,1,0.36,1)" });
    spread.onfinish = () => setFloor(color);
    return () => spread.cancel();
  }, [color, floor]);

  const pick = (i: number) => { setJob(i); setDone(0); setApproved(false); mascot.current?.hop(); };
  const stateOf = (i: number): StepState => (i < done || approved ? "done" : i === LAST && done === LAST ? "waiting" : i === done ? "running" : "todo");
  const total = steps.reduce((sum, s, i) => sum + (i < done ? s[3] : 0), 0);
  const noteOf = (i: number, cost: number) => ({ done: i === LAST ? "approved" : `$${cost.toFixed(2)}`, waiting: "waiting on you", running: "running", todo: "" })[stateOf(i)];

  return (
    <section className="hero home-hero bg-navy on-dark">
      <div className="wrap">
        <h1 className="h1">Build AI workflows<br />that run lean</h1>
        <p className="lead">Give each step the model, app or agent that suits it. See what every run costs, and approve what matters</p>
        <div className="row"><a href="/get" className="btn cream big">Get Ubyss</a><a href="/product" className="btn text big">See how it works</a></div>
        <div className="jobs">
          <div className="job-list" role="group" aria-label="Pick a workflow">
            {JOBS.map((j, i) => <button key={j.name} type="button" className="job" aria-pressed={i === job} onClick={() => pick(i)}><span className="wide-only">{j.name}</span><span className="phone-only">{j.short}</span></button>)}
          </div>
          <div className="panel job-card">
            <div className="job-top"><span>{JOBS[job]!.name}</span><span className="mono">${total.toFixed(2)}</span></div>
            <Rail states={steps.map((_, i) => stateOf(i))} />
            <ol className="flow">
              {steps.map(([name, who, mark, cost], i) => <li key={name} className={stateOf(i) === "todo" ? "" : "on"}><Mark who={mark} /><span className="flow-name">{name}<small>{who}</small></span><span className="mono">{noteOf(i, cost)}</span></li>)}
            </ol>
            <button type="button" className="btn navy" disabled={done < LAST || approved} onClick={() => { setApproved(true); mascot.current?.cheer(2200); }}>{approved ? "Approved" : "Approve"}</button>
          </div>
        </div>
      </div>
      <div className="giant">
        <div className="giant-disc" style={{ background: floor }} aria-hidden="true"><div ref={wipe} className="giant-wipe" style={{ background: color }} /></div>
        <button type="button" aria-label="Make the mascot jump" onClick={() => mascot.current?.cheer()}><Mascot ref={mascot} look={look} viewBox="-14 -2 140 154" /></button>
      </div>
    </section>
  );
}
