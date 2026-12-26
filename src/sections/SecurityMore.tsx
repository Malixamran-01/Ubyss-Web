import "./security.css";
import { Picker, type PickerItem } from "../components/Picker";

const FACTS = [
  ["Keys are locked away", "Every saved secret is encrypted. When you host Ubyss, the master key stays with you"],
  ["Connections stay in their lane", "Each one may only reach the addresses it declared"],
  ["Agents get a key to one task", "It works while their step runs, then stops"],
  ["It listens only to you at first", "A fresh server answers this computer alone. Opening it up needs a setup code"],
  ["Loops get cut", "Tasks that keep starting each other are found and stopped"],
  ["Work survives a restart", "Tasks and waits pick up where they were"],
];
const ROLES: PickerItem[] = [
  { name: "Owner", hint: "runs the place", look: "crown", title: "Sets up everything", text: "Server, connections, budgets, rules, sign-in and members. Reads the audit trail" },
  { name: "Editor", hint: "builds", look: "hardhat", title: "Builds workspaces and workflows", text: "Chooses the steps and who does each one" },
  { name: "Runner", hint: "starts and answers", look: "tennis", title: "Starts tasks and answers what comes back", text: "Approves, rejects or asks for changes" },
  { name: "Viewer", hint: "follows along", look: "bear", title: "Reads results and spending", text: "Can look at everything they were given, and change none of it" },
];
const TRAIL = [["09:42", "Ada", "approved “Heat pumps for small offices”"], ["09:40", "Ada", "set Gmail to Ask first"], ["09:31", "Sam", "started “Reply to Priya”"], ["09:12", "Sam", "signed in with a passkey"]];
const WAYS = ["Passkey", "Email and password", "Two-factor codes", "Google or GitHub", "OpenID Connect", "SAML, such as Okta or Entra ID"];

export function SecurityMore() {
  return (
    <>
      <section className="band"><div className="wrap"><h2 className="h2" style={{ maxWidth: 860 }}>What it does while you are not looking</h2><div className="facts ruled">{FACTS.map(([t, d]) => <div key={t}><h3 className="h3">{t}</h3><p>{d}</p></div>)}</div></div></section>
      <section className="band bg-mint"><Picker label="Roles" items={ROLES}><h2 className="h2">Four roles, no mystery</h2></Picker></section>
      <section className="band bg-ink on-dark">
        <div className="wrap">
          <div className="split middle"><div><h2 className="h2">Who did what, and when</h2><p className="lead">Sign-ins, starts, approvals and changes are written down for owners to read</p></div><ul className="trail">{TRAIL.map(([time, who, what]) => <li key={time}><span className="mono">{time}</span><span><b>{who}</b> {what}</span></li>)}</ul></div>
          <h3 className="h3 ways-title">Ways to sign in</h3><ul className="ways">{WAYS.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
