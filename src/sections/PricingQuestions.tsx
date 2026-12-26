import "./pricing.css";
import { useRef, useState, type SyntheticEvent } from "react";
import { ComingSoon } from "../components/ComingSoon";
import { NotReadyError, requestInvite } from "../lib/api";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

const QUESTIONS = [
  ["Who pays for the AI models?", "You do, straight to the provider, with your own key. Ubyss shows what each step cost. Cloud may also include a small starter allowance, so you can try it before adding a key"],
  ["What counts as a workflow run?", "Starting a workflow counts once. Retries, approvals, loops and sub-tasks inside it do not count, and neither do test runs in the editor"],
  ["What if we run out of room?", "New files go to a drive you connected. Without one, that step stops and says storage is full. Nothing is deleted"],
  ["Do connected drives count?", "No. They are free on every plan and sit outside your storage"],
  ["What if a payment fails?", "You have seven days to fix it. After that the Free limits apply, and your files stay readable"],
  ["Can we cancel?", "Yes. You keep the plan until the end of the period, then move to Free"],
];

export function PricingQuestions() {
  const [open, setOpen] = useState(0);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [soon, setSoon] = useState(false);
  const mascot = useRef<MascotHandle>(null);
  const input = useRef<HTMLInputElement>(null);

  const submit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setNote("Check the email address"); input.current?.focus(); return; }
    setNote("");
    try { await requestInvite(email.trim()); setNote("You are on the list"); } catch (err) {
      if (err instanceof NotReadyError) setSoon(true);
      else setNote("That didn’t go through. Please try again");
    }
  };

  return (
    <>
      <section className="band bg-yellow">
        <div className="wrap questions">
          <div><h2 className="h2">Before you ask</h2><MascotDisc ref={mascot} look="bear" fill="#fff4de" /></div>
          <div className="ruled">{QUESTIONS.map(([q, a], i) => (
            <div key={q} className="question"><h3><button type="button" aria-expanded={i === open} aria-controls={`answer-${i}`} onClick={() => { setOpen(i === open ? -1 : i); mascot.current?.hop(); }}>{q}<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button></h3><p id={`answer-${i}`} hidden={i !== open}>{a}</p></div>
          ))}</div>
        </div>
      </section>
      <section id="invite" className="band bg-navy on-dark">
        <div className="wrap split">
          <div><h2 className="h2">The cloud opens by invitation</h2><p className="lead">Leave your email and we will write when there is a place</p></div>
          <form noValidate onSubmit={submit}>
            <label className="field-label" htmlFor="email">Email</label>
            <div className="invite"><input ref={input} id="email" type="email" autoComplete="email" className="field" value={email} aria-invalid={note === "Check the email address"} aria-describedby="invite-note" onChange={(e) => { setEmail(e.target.value); setNote(""); }} /><button className="btn cream">Ask for an invite</button></div>
            <p id="invite-note" className="invite-note" aria-live="polite">{note}</p>
          </form>
        </div>
      </section>
      <ComingSoon topic="invite" open={soon} onClose={() => setSoon(false)} />
    </>
  );
}
