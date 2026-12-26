import "./home.css";
import { useEffect, useState } from "react";
import { Logo } from "../components/Logo";
import { Rail, type StepState } from "../components/Rail";
import type { LogoName } from "../data/logos";
import type { LookName } from "../mascot/looks";
import { prefersStill } from "../mascot/useFrame";
import { cheerCompanion } from "../scroll/Companion";
import { Perch } from "../scroll/Shot";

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

export function HomeJobs() {
  const [job, setJob] = useState(0);
  const [done, setDone] = useState(0);
  const [approved, setApproved] = useState(false);
  const { name: title, look, color, steps } = JOBS[job]!;

  // The steps run one after another, then the last one waits for a person.
  useEffect(() => {
    if (done >= LAST) return;
    const timer = setTimeout(() => setDone(done + 1), prefersStill() ? 0 : done === 0 ? 1200 : 700);
    return () => clearTimeout(timer);
  }, [done, job]);

  const pick = (i: number) => { setJob(i); setDone(0); setApproved(false); cheerCompanion(500); };
  const stateOf = (i: number): StepState => (i < done || approved ? "done" : i === LAST && done === LAST ? "waiting" : i === done ? "running" : "todo");
  const total = steps.reduce((sum, s, i) => sum + (i < done ? s[3] : 0), 0);
  const noteOf = (i: number, cost: number) => ({ done: i === LAST ? "approved" : `$${cost.toFixed(2)}`, waiting: "waiting on you", running: "running", todo: "" })[stateOf(i)];

  return (
    <section className="band bg-yellow">
      <div className="wrap jobs">
        <div className="jobs-text">
          <h2 className="h2">Pick a job and watch it run</h2>
          <p className="lead">Small steps go to a free model, the hard one to a strong model, and the last word stays with you</p>
          <div className="job-list" role="group" aria-label="Pick a workflow">
            {JOBS.map((j, i) => <button key={j.name} type="button" className="job" aria-pressed={i === job} onClick={() => pick(i)}><span className="wide-only">{j.name}</span><span className="phone-only">{j.short}</span></button>)}
          </div>
        </div>
        <div className="job-stand">
          <Perch look={look} face={approved ? "happy" : "open"} disc={color === "#ffcf39" ? "#fff4de" : color} />
          <div className="panel job-card">
            <div className="job-top"><span>{title}</span><span className="mono">${total.toFixed(2)}</span></div>
            <Rail states={steps.map((_, i) => stateOf(i))} />
            <ol className="flow">
              {steps.map(([name, who, mark, cost], i) => <li key={name} className={stateOf(i) === "todo" ? "" : "on"}><Mark who={mark} /><span className="flow-name">{name}<small>{who}</small></span><span className="mono">{noteOf(i, cost)}</span></li>)}
            </ol>
            <button type="button" className="btn navy" disabled={done < LAST || approved} onClick={() => { setApproved(true); cheerCompanion(2200); }}>{approved ? "Approved" : "Approve"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
