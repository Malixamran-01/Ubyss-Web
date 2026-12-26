import "./usecases.css";
import { Mascot } from "../mascot/Mascot";

const TEMPLATES = [
  { name: "Research Brief", color: "#8deac5", look: "detective", text: "A researcher takes notes, an editor writes, and a person signs it off", steps: ["Search", "Research", "Draft", "Review"] },
  { name: "Support Triage", color: "#ff707b", look: "headphones", text: "Sorts a message into billing, a bug or anything else, then drafts the right reply", steps: ["Look up", "Sort", "Reply", "Review", "Send"] },
  { name: "Field Research", color: "#65bafa", look: "astronaut", text: "An outside agent investigates and may ask you a question on the way", steps: ["Investigate", "Write", "Review"] },
  { name: "Content Desk", color: "#b99bfa", look: "beret", text: "One plan becomes one small task for each post, all at the same time", steps: ["Plan", "Posts", "Overview", "Review"] },
] as const;
const CHANGES = [
  ["Why is the AI bill so high this month?", "See it by workspace, connection, model and day"],
  ["An agent, an n8n flow and a tool held together by scripts", "Each one is a step, and the steps are joined up"],
  ["A tool says “fetch failed”", "It says “Can’t reach the service”, with what to try next"],
  ["An agent needs tools, and you hand it the keys", "It calls tools through the task, under your rules and budget"],
];

export function UseCasesTemplates() {
  return (
    <>
      <section className="bg-ink">
        <div className="wrap on-dark" style={{ paddingTop: 112, paddingBottom: 56 }}><h2 className="h2">Four to start from</h2></div>
        <div className="temps">{TEMPLATES.map((t) => (
          <article key={t.name} className="temp" style={{ background: t.color }}><h3>{t.name}</h3><p>{t.text}</p><ol>{t.steps.map((s, i) => <li key={s}><span className="mono">{i + 1}</span>{s}</li>)}</ol><Mascot look={t.look} viewBox="-14 -2 140 154" /></article>
        ))}</div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="h2" style={{ maxWidth: 760 }}>What changes on a normal day</h2>
          <div className="changes ruled">{CHANGES.map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}</div>
          <div className="row" style={{ marginTop: 32 }}><a href="/get" className="btn navy">Get Ubyss</a><a href="/workflows" className="btn pale">Build your own</a></div>
        </div>
      </section>
    </>
  );
}
