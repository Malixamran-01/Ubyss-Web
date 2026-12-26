import "./workflows.css";
import { useState } from "react";

const WAYS = [{ name: "A form", hint: "each answer starts a task" }, { name: "A chat box", hint: "on any website" }, { name: "A question by email", hint: "the task waits for the reply" }];

export function WorkflowReach() {
  const [at, setAt] = useState(0);
  const [sent, setSent] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  return (
    <section className="band">
      <div className="wrap reach">
        <div>
          <h2 className="h2">Bring in people who never sign in</h2>
          <p className="lead">Customers and suppliers can start a task or answer a question without an account</p>
          <div className="picker-list three-up" role="group" aria-label="Ways to reach people">
            {WAYS.map((w, i) => <button key={w.name} type="button" className="pick" style={i === at ? { background: "var(--ink)", color: "var(--cream)" } : undefined} aria-pressed={i === at} onClick={() => { setAt(i); setSent(false); setReply(null); }}><b>{w.name}</b><span>{w.hint}</span></button>)}
          </div>
        </div>
        <div className="window">
          <div className="window-bar">{["Ask for a quote", "Chat with us", "A question about your order"][at]}<span style={{ marginLeft: "auto", color: "#55555c" }}>Sample</span></div>
          <div className="window-body" aria-live="polite">
            {at === 0 && (sent ? (
              <><h3 className="h3">Thanks, we have it</h3><p style={{ marginTop: 8 }}>In Ubyss, this answer has just started a task. This sample sent nothing</p><button type="button" className="btn pale" style={{ marginTop: 24 }} onClick={() => setSent(false)}>Fill it in again</button></>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <label className="field-label" htmlFor="q-what">What do you need?</label><input id="q-what" className="field" defaultValue="40 chairs for an office" />
                <label className="field-label" htmlFor="q-more">Anything else?</label><textarea id="q-more" className="field" defaultValue="Delivery by the end of March" />
                <button className="btn navy">Send</button>
              </form>
            ))}
            {at === 1 && <><p className="bubble">Hello. What can I help with?</p>{sent ? <><p className="bubble me">Where is my order?</p><p className="bubble">Order 4412 left on Tuesday. It should arrive tomorrow</p><button type="button" className="btn pale" onClick={() => setSent(false)}>Start again</button></> : <button type="button" className="btn navy" onClick={() => setSent(true)}>Where is my order?</button>}</>}
            {at === 2 && <><h3 className="h3">The blue chairs are out of stock</h3><p style={{ margin: "8px 0 24px" }}>Would you like grey ones this week, or blue ones in April?</p>{reply ? <p className="bubble me" style={{ marginLeft: 0 }}>{reply}. The task carries on with this answer</p> : <div className="row"><button type="button" className="btn navy" onClick={() => setReply("Grey, this week")}>Grey, this week</button><button type="button" className="btn pale" onClick={() => setReply("Blue, in April")}>Blue, in April</button></div>}</>}
          </div>
        </div>
      </div>
    </section>
  );
}
