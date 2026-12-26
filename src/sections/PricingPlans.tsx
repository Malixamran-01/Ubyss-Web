import "./pricing.css";
import { useRef, useState } from "react";
import { PRICES } from "../config";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";

const SOON = "Price not set yet";
const PLANS: { name: string; price: string; who: string; gives: string[]; look: LookName; height: number; button: string; href: string }[] = [
  { name: "Local", price: "No service fee", who: "On your own computer or server", gives: ["No plan limits on people or tasks", "Files stay on your disk", "Help from the docs"], look: "computer", height: 450, button: "Get Ubyss", href: "/get" },
  { name: "Cloud Free", price: "$0", who: "For trying it on your own", gives: ["1 person", "100 tasks a month, 1 at a time", "200 MB of files"], look: "sunrise", height: 500, button: "Ask for an invite", href: "#invite" },
  { name: "Cloud Plus", price: PRICES.plus ?? SOON, who: "For one person with regular work", gives: ["1 person", "1,000 tasks a month, 3 at a time", "5 GB of files", "Help by email"], look: "cat", height: 550, button: "Ask for an invite", href: "#invite" },
  { name: "Cloud Team", price: PRICES.teamSeat === null ? SOON : `$${PRICES.teamSeat} a seat, a month`, who: "For three people or more", gives: ["Everyone shares 5,000 tasks a month", "10 tasks at a time", "25 GB of files, and 5 GB more per seat", "Your questions go first"], look: "crown", height: 600, button: "Ask for an invite", href: "#invite" },
];
const CROWD: LookName[] = ["crown", "detective", "headphones", "beret", "hardhat", "bowler", "cat", "chef", "rabbit", "dino", "star", "wizard", "puppy", "moon", "crab", "punk", "butterfly", "sunrise", "tennis", "bear"];
const ROWS = [
  ["People", "No plan limit", "1", "1", "3 or more"], ["Tasks a month", "No plan limit", "100", "1,000", "5,000 shared"], ["Tasks at a time", "You decide", "1", "3", "10"],
  ["Files kept", "Your disk", "200 MB", "5 GB", "25 GB + 5 GB a seat"], ["Largest file", "50 MB", "25 MB", "50 MB", "50 MB"], ["Open public links", "You decide", "20", "100", "500"], ["Help", "Docs", "Docs", "Email", "Priority email"],
];

function PlanTabs({ plan, onPick }: { plan: number; onPick: (i: number) => void }) {
  return <div className="phone-only plan-tabs" role="group" aria-label="Plan">{PLANS.map((p, i) => <button key={p.name} type="button" aria-pressed={i === plan} onClick={() => onPick(i)}>{p.name.replace("Cloud ", "")}</button>)}</div>;
}

export function PricingPlans() {
  const [seats, setSeats] = useState(6);
  /** The plan a phone shows. Wider screens show all four. */
  const [plan, setPlan] = useState(0);
  const crowd = useRef<(MascotHandle | null)[]>([]);
  const change = (next: number) => { for (let i = seats; i < next; i++) crowd.current[i]?.hop(); setSeats(next); };
  return (
    <>
      <section className="hero price-hero bg-pink">
        <div className="wrap">
          <h1 className="h1" style={{ maxWidth: 900 }}>Pick where Ubyss lives</h1>
          <p className="lead">Run it yourself, or let us host it. You pay AI providers directly with your own keys</p>
          <PlanTabs plan={plan} onPick={setPlan} />
          <div className="podium">{PLANS.map((p, i) => (
            <article key={p.name} className={i === plan ? "" : "off"}><Mascot look={p.look} viewBox="-14 -2 140 152" />
              <div className={`tier ${i === 3 ? "main" : ""}`} style={{ "--h": `${p.height}px`, "--step": i } as React.CSSProperties}><h2>{p.name}</h2><div className="tier-price">{p.price}</div><div className="tier-for">{p.who}</div><ul>{p.gives.map((g) => <li key={g}>{g}</li>)}</ul><a href={p.href} className="btn cream">{p.button}</a></div>
            </article>
          ))}</div>
        </div>
      </section>
      <section className="band bg-mint">
        <div className="wrap">
          <div className="split"><h2 className="h2">Add a seat, add some room</h2><div className="limit-seats"><label htmlFor="seats" className="row" style={{ justifyContent: "space-between", fontSize: 17, fontWeight: 500 }}>Seats on Cloud Team<output htmlFor="seats" className="mono" style={{ fontSize: 28 }}>{seats}</output></label><input id="seats" type="range" className="range" min={3} max={20} value={seats} onChange={(e) => change(+e.target.value)} /></div></div>
          <div className="crowd" aria-hidden="true">{CROWD.map((look, i) => <div key={look} className={i < seats ? "in" : ""}><Mascot ref={(m) => { crowd.current[i] = m; }} look={look} tail={false} viewBox="-2 -2 104 154" /></div>)}</div>
          <div className="sums"><div>Files for the team<b>{25 + 5 * seats} GB</b></div><div>Tasks a month, shared<b>5,000</b></div><div>Price a month<b>{PRICES.teamSeat === null ? "Not set yet" : `$${PRICES.teamSeat * seats}`}</b></div></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="h2">Side by side</h2>
          <PlanTabs plan={plan} onPick={setPlan} />
          <div className="compare" tabIndex={0} role="region" aria-label="Plans side by side"><table><thead><tr><th scope="col">What you get</th>{PLANS.map((p, i) => <th key={p.name} scope="col" className={i === plan ? "" : "off"}>{p.name}</th>)}</tr></thead><tbody>{ROWS.map(([h, ...cells]) => <tr key={h}><th scope="row">{h}</th>{cells.map((c, i) => <td key={i} className={i === plan ? "" : "off"}>{c}</td>)}</tr>)}</tbody></table></div>
        </div>
      </section>
    </>
  );
}
