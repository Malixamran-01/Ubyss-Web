import "./home.css";
import { useRef, useState } from "react";
import type { LookName } from "../mascot/looks";
import { Mascot } from "../mascot/Mascot";
import { useProgress } from "../scroll/useProgress";

const TEAMS: { name: string; spent: number; look: LookName }[] = [
  { name: "Research", spent: 18.4, look: "detective" }, { name: "Support", spent: 12.1, look: "headphones" }, { name: "Content", spent: 6.3, look: "beret" },
  { name: "Code", spent: 21.7, look: "hardhat" }, { name: "Reports", spent: 9.5, look: "bowler" },
];
/** Bars and the line rise by `--dollar` for each dollar, which is set in home.css. */
const rise = (dollars: number) => ({ transform: `translateY(calc(${-dollars} * var(--dollar)))` });

export function HomeSpend() {
  const [limit, setLimit] = useState(20);
  const section = useRef<HTMLElement>(null);
  useProgress(section, "passing");
  return (
    <section ref={section} className="band bg-yellow spend">
      <div className="wrap">
        <div className="split">
          <div><h2 className="h2">Draw the line on spending</h2><p className="lead">Ubyss checks the likely cost before each step and stops at your limit. Calls with no price set are marked, so you can add one</p></div>
          <div className="limit"><label htmlFor="limit"><span>Monthly limit per workspace</span><output className="mono" htmlFor="limit">${limit}.00</output></label><input id="limit" type="range" className="range" min={5} max={25} value={limit} onChange={(e) => setLimit(+e.target.value)} /></div>
        </div>
        <div className="chart">
          <div className="limit-line" aria-hidden="true" style={rise(limit)} />
          {TEAMS.map((team) => {
            const spent = Math.min(team.spent, limit), stopped = team.spent >= limit;
            return (
              <div key={team.name} className="bar">
                <div className="bar-move" style={rise(spent)}>
                  <Mascot look={team.look} face={stopped ? "shut" : "open"} viewBox="-6 -2 124 152" />
                  <div className={`bar-body ${stopped ? "stopped" : ""}`}><div className="mono">${spent.toFixed(2)}</div>{team.name}<small>{stopped ? "Stopped at limit" : "Working"}</small></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
