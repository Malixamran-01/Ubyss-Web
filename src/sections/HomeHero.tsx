import "./home.css";
import { useRef } from "react";
import { AppWindow, Perch, Shot } from "../scroll/Shot";
import { clamp, ease, mix, useProgress } from "../scroll/useProgress";

/** The headline with the app beside it. Scrolling brings the app to the middle of the screen, mascot on top. */
export function HomeHero() {
  const scene = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const perch = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLParagraphElement>(null);

  useProgress(scene, "pinned", (progress) => {
    if (!scene.current || !copy.current || !app.current || !perch.current || !disc.current || !note.current) return;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    // Small screens and people who asked for less motion get a scene of one screen, which stays as it is.
    const p = scene.current.offsetHeight > vh * 1.4 ? progress : 0;
    const move = ease(p / 0.7), away = ease(p / 0.4);
    const el = app.current, w = el.offsetWidth, h = el.offsetHeight;
    const full = Math.min((vw - 64) / w, (vh - 150) / h), scale = mix(1, full, move);
    const x = mix(0, vw / 2 - (w * full) / 2 - el.offsetLeft, move), y = mix(0, vh - 48 - h * full - el.offsetTop, move);
    el.style.transform = p ? `translate(${x}px, ${y}px) scale(${scale})` : "";
    // The mascot shrinks while the window grows, so it always has room above it.
    perch.current.style.transform = p ? `scale(${mix(1, 88 / (perch.current.offsetWidth || 1), move) / scale})` : "";
    disc.current.style.transform = `scale(${1 - away})`;
    copy.current.style.opacity = `${1 - away}`;
    copy.current.style.visibility = away === 1 ? "hidden" : "visible";
    copy.current.style.transform = p ? `translateX(${-160 * away}px)` : "";
    note.current.style.opacity = `${clamp((p - 0.6) / 0.15)}`;
  });

  return (
    <section ref={scene} className="scene bg-navy on-dark">
      <div className="scene-stage">
        <div className="wrap scene-copy">
          <div ref={copy}>
            <h1 className="h1">Build AI workflows<br />that run lean</h1>
            <p className="lead">Give each step the model, app or agent that suits it. See what every run costs, and approve what matters</p>
            <div className="row"><a href="/get" className="btn cream big">Get Ubyss</a><a href="/product" className="btn text big">See how it works</a></div>
          </div>
        </div>
        <div ref={app} className="scene-window">
          <div ref={disc} className="scene-disc" aria-hidden="true" />
          <div ref={perch} className="scene-perch"><Perch look="detective" /></div>
          <AppWindow><Shot name="home" eager /></AppWindow>
        </div>
        <p ref={note} className="scene-note">The app’s home screen, with sample data</p>
      </div>
    </section>
  );
}
