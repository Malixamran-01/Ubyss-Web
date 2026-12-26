import "./home.css";
import { useEffect, useRef, useState } from "react";
import { Rail, type StepState } from "../components/Rail";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { prefersStill } from "../mascot/useFrame";

type Step = [name: string, cost: string];
const JOBS: { name: string; look: LookName; color: string; steps: Step[] }[] = [
  { name: "Write a research brief", look: "detective", color: "#ff707b", steps: [["Search the web", "$0.01"], ["Take notes", "$0.08"], ["Write the draft", "$0.12"], ["Review", ""]] },
  { name: "Answer a customer", look: "headphones", color: "#ffcf39", steps: [["Read the ticket", "$0.01"], ["Look up the order", "$0.00"], ["Write the reply", "$0.03"], ["Send it", ""]] },
  { name: "Plan a week of posts", look: "beret", color: "#ff92bf", steps: [["Pick five topics", "$0.02"], ["Write each post", "$0.11"], ["Make the pictures", "$0.20"], ["Review", ""]] },
  { name: "Fix a GitHub issue", look: "hardhat", color: "#8deac5", steps: [["Read the issue", "$0.01"], ["Change the code", "$0.34"], ["Run the tests", "$0.00"], ["Merge", ""]] },
  { name: "Report the numbers", look: "bowler", color: "#65bafa", steps: [["Fetch the sheet", "$0.00"], ["Check the totals", "$0.04"], ["Write the summary", "$0.05"], ["Share it", ""]] },
];
const LAST = 3;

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
  const noteOf = (i: number, cost: string) => ({ done: i === LAST ? "approved" : cost, waiting: "waiting on you", running: "running", todo: "" })[stateOf(i)];

  return (
    <section className="hero home-hero bg-navy on-dark">
      <div className="wrap">
        <h1 className="h1">Give AI the job.<br />Keep the last word</h1>
        <p className="lead">Build AI workflows from the models, apps and agents you already use. Run them, approve what matters and see what every step costs</p>
        <div className="row"><a href="/get" className="btn cream big">Get Ubyss</a><a href="/product" className="btn text big">See how it works</a></div>
        <div className="jobs">
          <div role="group" aria-label="Pick a job">
            {JOBS.map((j, i) => <button key={j.name} type="button" className="job" aria-pressed={i === job} onClick={() => pick(i)}>{j.name}</button>)}
          </div>
          <div className="panel job-card">
            <Rail states={steps.map((_, i) => stateOf(i))} />
            <ul style={{ marginTop: 12 }}>
              {steps.map(([name, cost], i) => <li key={name} className={`line ${stateOf(i) === "todo" ? "" : "on"}`}><span>{name}</span><span className="mono">{noteOf(i, cost)}</span></li>)}
            </ul>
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
