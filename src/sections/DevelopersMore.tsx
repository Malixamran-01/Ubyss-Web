import "./developers.css";
import { useState } from "react";

const FACTS = [
  ["Keep workflows in Git", "Push and pull workflows as files, so changes go through review and move from test to live"],
  ["Write your own connection", "Build a module with the SDK, check it with the test kit and drop it in a folder"],
  ["Run code inside a step", "JavaScript in a sandbox, with limits on time and memory"],
  ["Use your own secret store", "Read keys from HashiCorp Vault, AWS or Azure instead of keeping them in Ubyss"],
  ["Watch it like any service", "Prometheus metrics, OpenTelemetry traces and log streaming are built in"],
  ["Add more workers", "Split the work across processes when one is not enough"],
];
const COLORS = [["Navy", "#1d3a8a"], ["Green", "#0f6b4c"], ["Plum", "#7a2d6f"], ["Rust", "#a63d1c"]] as const;

export function DevelopersMore() {
  const [name, setName] = useState("Acme Desk");
  const [color, setColor] = useState<string>(COLORS[1][1]);
  return (
    <>
      <section className="band"><div className="wrap"><h2 className="h2" style={{ maxWidth: 800 }}>Built to fit the way you already ship</h2><div className="facts ruled">{FACTS.map(([t, d]) => <div key={t}><h3 className="h3">{t}</h3><p>{d}</p></div>)}</div></div></section>
      <section className="band bg-yellow">
        <div className="wrap brand-demo">
          <div>
            <h2 className="h2">Put your own name on it</h2>
            <p className="lead">Run Ubyss with your name, logo and colour, or inside another product. This needs an agreement with us first</p>
            <div style={{ maxWidth: 440, marginTop: 36 }}>
              <label className="field-label" htmlFor="own-name">Name</label><input id="own-name" className="field" maxLength={24} value={name} onChange={(e) => setName(e.target.value)} />
              <div className="field-label" id="own-color" style={{ marginTop: 24 }}>Colour</div>
              <div className="swatches" role="group" aria-labelledby="own-color">{COLORS.map(([n, c]) => <button key={c} type="button" style={{ "--c": c } as React.CSSProperties} aria-label={n} aria-pressed={c === color} onClick={() => setColor(c)} />)}</div>
            </div>
          </div>
          <div className="panel signin" style={{ "--c": color } as React.CSSProperties} role="img" aria-label={`A sign-in card for ${name || "your product"}`}><div className="signin-logo">{(name.trim()[0] ?? "?").toUpperCase()}</div><div className="signin-name">{name.trim() || "Your name"}</div><div style={{ height: 14 }} /><i>Email</i><i>Password</i><i className="go">Sign in</i></div>
        </div>
      </section>
      <section className="band bg-navy on-dark"><div className="wrap split"><h2 className="h2">Read how it works</h2><div className="row dev-links"><a href="/docs/command-line" className="btn cream big">Command line guide</a><a href="/docs" className="btn text big">All guides</a></div></div></section>
    </>
  );
}
