import "./home.css";
import { useRef } from "react";
import { Mascot } from "../mascot/Mascot";
import { useProgress } from "../scroll/useProgress";

/** The two sides of Ubyss: where the work is built, and where it is watched. */
export function HomeHalves() {
  const halves = useRef<HTMLDivElement>(null);
  useProgress(halves, "passing");
  return (
    <div ref={halves} className="halves">
      <section className="half bg-coral">
        <h2 className="h2">One half is a workshop</h2>
        <p className="lead">Put steps in order, or describe the job and get a draft. Write, look things up, run code, make pictures, call an app</p>
        <a href="/workflows" className="btn ink">See how you build</a>
        <Mascot look="hardhat" viewBox="-14 -2 140 154" />
      </section>
      <section className="half bg-sky">
        <h2 className="h2">The other is a control room</h2>
        <p className="lead">See what is running, what is waiting on you and what it cost. Answer from the app, Slack, Telegram or email</p>
        <a href="/product" className="btn ink">See the control room</a>
        <Mascot look="headphones" viewBox="-14 -2 140 154" />
      </section>
    </div>
  );
}
