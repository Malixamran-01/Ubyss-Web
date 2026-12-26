import "./workflows.css";
import { useEffect, useState } from "react";
import { MascotDisc } from "../mascot/Mascot";
import { prefersStill } from "../mascot/useFrame";

const DRAFTS = [
  { ask: "When an invoice arrives by email, check it against the order and ask me before paying", name: "Check an invoice", steps: [["Read the invoice", "Model"], ["Find the order", "App action"], ["Do they match?", "If"], ["Approve the payment", "Approval"]] },
  { ask: "Every Monday, read our reviews and tell the team what changed", name: "Weekly reviews", steps: [["Fetch the reviews", "App action"], ["Group them by topic", "Model"], ["Compare with last week", "Code"], ["Post to Slack", "App action"]] },
  { ask: "Turn a product photo into three posts with captions", name: "Photo to posts", steps: [["Look at the photo", "Model"], ["Crop it three ways", "Image"], ["Write the captions", "Model"], ["Pick the best", "Approval"]] },
];
const AFTER = [
  ["Try it on sample data", "Run the whole thing or a single step before anyone depends on it. Freeze a step’s answer to test the rest"],
  ["Publish when it’s ready", "Edits stay a draft until you publish. Compare versions, or go back to an old one"],
  ["Score the answers", "Run a workflow over a set of examples and see which version does better"],
  ["Fix a task that failed", "Open a past task in the editor with its real data, and carry on from the step that broke"],
];

export function WorkflowDraft() {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(4);
  const draft = DRAFTS[at]!;
  const writing = shown < draft.steps.length;
  useEffect(() => {
    if (!writing) return;
    const timer = setTimeout(() => setShown(shown + 1), prefersStill() ? 0 : 450);
    return () => clearTimeout(timer);
  }, [shown, writing]);
  return (
    <section className="band bg-ink on-dark">
      <div className="wrap">
        <div className="split middle">
          <div>
            <h2 className="h2">Or say it, and get a draft</h2>
            <p className="lead">Describe the job in your own words. Ubyss lays out the steps, and you change what you like</p>
            <div className="asks" role="group" aria-label="Examples">
              {DRAFTS.map((d, i) => <button key={d.name} type="button" className="ask-line" aria-pressed={i === at} onClick={() => { setAt(i); setShown(0); }}>{d.ask}</button>)}
            </div>
          </div>
          <div className="draft">
            <MascotDisc look="wizard" face={writing ? "shut" : "open"} />
            <div className="panel" aria-live="polite">
              <div className="draft-title"><span>{draft.name}</span><span className="muted" style={{ fontWeight: 400 }}>{writing ? "Drafting" : "Draft"}</span></div>
              <ol>{draft.steps.map(([name, kind], i) => <li key={name} className={i < shown ? "in" : ""}><span className="mono muted">{i + 1}</span>{name}<span className="muted">{kind}</span></li>)}</ol>
            </div>
          </div>
        </div>
        <div className="facts ruled">{AFTER.map(([t, d]) => <div key={t}><h3 className="h3">{t}</h3><p>{d}</p></div>)}</div>
      </div>
    </section>
  );
}
