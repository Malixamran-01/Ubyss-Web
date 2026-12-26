import "./home.css";
import { useRef } from "react";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";
import { Perch } from "../scroll/Shot";
import { useProgress } from "../scroll/useProgress";

const CREW: LookName[] = ["cat", "chef", "rabbit", "crown", "dino", "star", "wizard", "puppy", "moon", "crab", "astronaut", "punk", "butterfly", "sunrise", "tennis", "fox", "lightning", "cloud", "bear", "computer", "detective"];
const COLORS = ["#869fff", "#ff707b", "#b99bfa", "#8deac5", "#ffcf39", "#65bafa", "#ff92bf"];

export function HomeCrew() {
  const cast = useRef<(MascotHandle | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  useProgress(section, "passing");
  return (
    <section ref={section} className="band crew">
      <div className="wrap split"><h2 className="h2">Every workspace gets its own face</h2><p className="lead">Research, support, content or code. Each has its own people, steps, budget and rules</p></div>
      <div className="crew-walk"><Perch look="sunrise" face="happy" /></div>
      <div className="wall">
        {CREW.map((look, i) => (
          <button key={look} type="button" className="tile" style={{ background: COLORS[(i * 3 + Math.floor(i / 7)) % 7] }} aria-label={`${look} mascot, make it jump`} onClick={() => cast.current[i]?.cheer()}>
            <Mascot ref={(m) => { cast.current[i] = m; }} look={look} tail={false} viewBox="-10 22 120 120" />
          </button>
        ))}
      </div>
    </section>
  );
}
