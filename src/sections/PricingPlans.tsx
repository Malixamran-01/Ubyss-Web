import "./pricing.css";
import { useRef, useState } from "react";
import { PRICES } from "../config";
import { about, CURRENCIES, RATE_DAY, useCurrency } from "../lib/currency";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";

const PLANS: { name: string; usd: number; who: string; gives: string[]; look: LookName; height: number; button: string; href: string }[] = [
  { name: "Local", usd: 0, who: "On your own computer or server", gives: ["Unlimited people and workflow runs", "Files stay on your disk", "Help from the docs"], look: "computer", height: 470, button: "Get Ubyss", href: "/get" },
  { name: "Cloud Free", usd: 0, who: "For trying it on your own", gives: ["1 person", "100 workflow runs a month, 1 at a time", "200 MiB of files"], look: "sunrise", height: 510, button: "Ask for an invite", href: "#invite" },
  { name: "Cloud Plus", usd: PRICES.plus, who: "For one person with regular work", gives: ["1 person", "1,000 workflow runs a month, 3 at a time", "5 GB of files", "Help by email"], look: "cat", height: 560, button: "Ask for an invite", href: "#invite" },
  { name: "Cloud Team", usd: PRICES.team, who: "For three people or more", gives: [`3 people included, then $${PRICES.extraSeat} each`, "5,000 workflow runs a month, 10 at a time", "40 GB of files to start with", "Single sign-on", "Priority help"], look: "crown", height: 620, button: "Ask for an invite", href: "#invite" },
];
/** Three people are in the price; the rest are extra seats. */
const price = (seats: number) => PRICES.team + (seats - 3) * PRICES.extraSeat;
const CROWD: LookName[] = ["crown", "detective", "headphones", "beret", "hardhat", "bowler", "cat", "chef", "rabbit", "dino", "star", "wizard", "puppy", "moon", "crab", "punk", "butterfly", "sunrise", "tennis", "bear"];
const ROWS = [
  ["Price a month", "Free", "Free", `$${PRICES.plus}`, `$${PRICES.team}, $${PRICES.extraSeat} per extra seat`], ["People", "Unlimited", "1", "1", "3 included"], ["Workflow runs a month", "Unlimited", "100", "1,000", "5,000"], ["Runs at a time", "You decide", "1", "3", "10"],
  ["Storage", "Your disk", "200 MiB", "5 GB", "40 GB to start"], ["Connections", "Unlimited", "Unlimited", "Unlimited", "Unlimited"], ["Models and providers", "All", "All", "All", "All"], ["Models on your computer", "Yes", "Yes", "Yes", "Yes"], ["Single sign-on", "Yes", "No", "No", "Yes"],
  ["Largest file", "50 MB", "25 MB", "50 MB", "50 MB"], ["Open public links", "You decide", "20", "100", "500"], ["Help", "Docs", "Docs", "Email", "Priority"],
];

function PlanTabs({ plan, onPick }: { plan: number; onPick: (i: number) => void }) {
  return <div className="phone-only plan-tabs" role="group" aria-label="Plan">{PLANS.map((p, i) => <button key={p.name} type="button" aria-pressed={i === plan} onClick={() => onPick(i)}>{p.name.replace("Cloud ", "")}</button>)}</div>;
}

export function PricingPlans() {
  const [currency, setCurrency] = useCurrency();
  const local = currency !== "USD";
  /** The "about" line under a dollar price. */
  const near = (text: string) => local && <span className="near">About {text}</span>;
  const abouts = [null, null, near(about(PRICES.plus, currency)), near(`${about(PRICES.team, currency)}, ${about(PRICES.extraSeat, currency)} per extra seat`)];
  const [seats, setSeats] = useState(3);
  /** The plan a phone shows. Wider screens show all four. */
  const [plan, setPlan] = useState(0);
  const crowd = useRef<(MascotHandle | null)[]>([]);
  const change = (next: number) => { for (let i = seats; i < next; i++) crowd.current[i]?.hop(); setSeats(next); };
  return (
    <>
      <section className="hero price-hero bg-pink">
        <div className="wrap">
          <h1 className="h1" style={{ maxWidth: 900 }}>Pick where Ubyss lives</h1>
          <p className="lead">Free to run yourself, or let us host it. Every plan has all models and connections, and you pay AI providers directly</p>
          <div className="show-in"><label htmlFor="currency">Show prices in</label><select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map(([code, name]) => <option key={code} value={code}>{name} ({code})</option>)}</select><span aria-live="polite">{local && `You pay in US dollars. Converted at the rate of ${RATE_DAY}`}</span></div>
          <PlanTabs plan={plan} onPick={setPlan} />
          <div className="podium">{PLANS.map((p, i) => (
            <article key={p.name} className={i === plan ? "" : "off"}><Mascot look={p.look} viewBox="-14 -2 140 152" />
              <div className={`tier ${i === 3 ? "main" : ""}`} style={{ "--h": `${p.height}px`, "--step": i } as React.CSSProperties}><h2>{p.name}</h2><div className="tier-price"><b>{p.usd ? `$${p.usd}` : "Free"}</b>{p.usd > 0 && " a month"}{p.usd > 0 && near(about(p.usd, currency))}</div><div className="tier-for">{p.who}</div><ul>{p.gives.map((g) => <li key={g}>{g}</li>)}</ul><a href={p.href} className="btn cream">{p.button}</a></div>
            </article>
          ))}</div>
        </div>
      </section>
      <section className="band bg-mint">
        <div className="wrap">
          <div className="split"><h2 className="h2">Add a seat, add some room</h2><div className="limit-seats"><label htmlFor="seats" className="row" style={{ justifyContent: "space-between", fontSize: 17, fontWeight: 500 }}>Seats on Cloud Team<output htmlFor="seats" className="mono" style={{ fontSize: 28 }}>{seats}</output></label><input id="seats" type="range" className="range" min={3} max={20} value={seats} onChange={(e) => change(+e.target.value)} /></div></div>
          <div className="crowd" aria-hidden="true">{CROWD.map((look, i) => <div key={look} className={i < seats ? "in" : ""}><Mascot ref={(m) => { crowd.current[i] = m; }} look={look} tail={false} viewBox="-2 -2 104 154" /></div>)}</div>
          <div className="sums"><div>Files for the team<b>{25 + 5 * seats} GB</b></div><div>Workflow runs a month, shared<b>5,000</b></div><div>Price a month<b>${price(seats)}{near(about(price(seats), currency))}</b></div></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="h2">Side by side</h2>
          <PlanTabs plan={plan} onPick={setPlan} />
          <div className="compare" tabIndex={0} role="region" aria-label="Plans side by side"><table><thead><tr><th scope="col">What you get</th>{PLANS.map((p, i) => <th key={p.name} scope="col" className={i === plan ? "" : "off"}>{p.name}</th>)}</tr></thead><tbody>{ROWS.map(([h, ...cells], row) => <tr key={h}><th scope="row">{h}</th>{cells.map((c, i) => <td key={i} className={i === plan ? "" : "off"}>{c}{row === 0 && abouts[i]}</td>)}</tr>)}</tbody></table></div>
        </div>
      </section>
    </>
  );
}
