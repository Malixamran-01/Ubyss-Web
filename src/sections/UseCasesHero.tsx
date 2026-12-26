import "./usecases.css";
import { useEffect, useRef, useState } from "react";
import { Rail, type StepState } from "../components/Rail";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { prefersStill } from "../mascot/useFrame";

const TEAMS: { name: string; look: LookName; color: string; today: string; after: string; steps: string[] }[] = [
  { name: "Research", look: "detective", color: "#ff707b", today: "Ask three chat apps, merge the answers and check the sources by hand", after: "Give it a topic, and get a cited draft from your notes and the web to approve", steps: ["Search", "Notes", "Draft", "Your review"] },
  { name: "Support", look: "headphones", color: "#ffcf39", today: "Read every ticket to decide who should answer it", after: "Each message is sorted, a reply is written, and you approve it before it goes out", steps: ["Look up", "Sort", "Reply", "Your review"] },
  { name: "Content", look: "beret", color: "#ff92bf", today: "Plan and write a week of posts one at a time", after: "One task plans the week, then writes every post side by side within one budget", steps: ["Plan", "Write posts", "Pictures", "Your review"] },
  { name: "Developers", look: "hardhat", color: "#8deac5", today: "Copy an issue into a coding agent and paste the result back", after: "An issue starts the task, an agent works on it, and you review before anything lands", steps: ["Read issue", "Agent works", "Tests", "Your review"] },
  { name: "Operations", look: "bowler", color: "#65bafa", today: "Remember to build the weekly report", after: "A schedule starts it on Monday, and the result is waiting in your inbox", steps: ["Fetch", "Check", "Summarise", "Your inbox"] },
];

export function UseCasesHero() {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(3);
  const [floor, setFloor] = useState(TEAMS[0]!.color);
  const wipe = useRef<HTMLDivElement>(null);
  const giant = useRef<MascotHandle>(null);
  const team = TEAMS[at]!;

  useEffect(() => {
    if (done >= 3) return;
    const timer = setTimeout(() => setDone(done + 1), prefersStill() ? 0 : 600);
    return () => clearTimeout(timer);
  }, [done, at]);
  useEffect(() => {
    if (team.color === floor) return;
    if (prefersStill() || !wipe.current) { setFloor(team.color); return; }
    const spread = wipe.current.animate([{ clipPath: "circle(0px at 80% 80%)" }, { clipPath: "circle(1800px at 80% 80%)" }], { duration: 700, easing: "cubic-bezier(0.22,1,0.36,1)" });
    spread.onfinish = () => setFloor(team.color);
    return () => spread.cancel();
  }, [team.color, floor]);

  return (
    <section className="hero teams-hero" style={{ background: floor }}>
      <div ref={wipe} className="teams-wipe" style={{ background: team.color }} aria-hidden="true" />
      <div className="wrap">
        <h1 className="h1" style={{ maxWidth: 1060 }}>Hand over the part you keep putting off</h1>
        <div className="teams" role="group" aria-label="Pick a team">{TEAMS.map((t, i) => <button key={t.name} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setDone(0); giant.current?.hop(); }}>{t.name}</button>)}</div>
        <div className="day" aria-live="polite">
          <div><h2>Today</h2><p>{team.today}</p></div>
          <div className="day-card"><h2>With Ubyss</h2><p>{team.after}</p><Rail states={team.steps.map((_, i): StepState => (i < done ? "done" : i === 3 && done === 3 ? "waiting" : i === done ? "running" : "todo"))} /><ol className="day-names">{team.steps.map((s) => <li key={s}>{s}</li>)}</ol></div>
        </div>
      </div>
      <div className="team-giant"><Mascot ref={giant} look={team.look} viewBox="-14 -2 140 154" width="100%" /></div>
    </section>
  );
}
