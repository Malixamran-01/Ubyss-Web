import "./scroll.css";
import { useEffect, useRef, useState } from "react";
import type { LookName } from "../mascot/looks";
import { Mascot, type Face, type MascotHandle } from "../mascot/Mascot";
import { useFrame } from "../mascot/useFrame";
import { clamp, ease, mix } from "./useProgress";

interface Spot { x: number; y: number; w: number; disc: number }
const JUMP = 0.7;
const CHEER = "ubyss:cheer";

/** Make the travelling mascot hop and smile. */
export const cheerCompanion = (ms: number) => window.dispatchEvent(new CustomEvent(CHEER, { detail: ms }));

/**
 * The mascot that comes along. It stands on the nearest `Perch`, moves with it, and jumps to the next one as the
 * page scrolls, changing costume on the way. Between perches it waits in the corner, on screens with room for that.
 */
export function Companion() {
  const page = useRef<Element>(null);
  const box = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const mascot = useRef<MascotHandle>(null);
  const [look, setLook] = useState<LookName>("detective");
  const [face, setFace] = useState<Face>("open");
  const trip = useRef({ to: undefined as Element | "corner" | null | undefined, from: { x: 0, y: 0, w: 0, disc: 0 }, now: { x: 0, y: 0, w: 0, disc: 0 }, began: -9, perches: [] as HTMLElement[], busy: [] as Element[], listed: -9 }).current;

  // Declared before useFrame, so the page is there to watch when it starts.
  useEffect(() => { page.current = document.documentElement; }, []);
  useEffect(() => {
    const cheer = (e: Event) => mascot.current?.cheer((e as CustomEvent<number>).detail);
    window.addEventListener(CHEER, cheer);
    return () => window.removeEventListener(CHEER, cheer);
  }, []);

  useFrame(page, (t, { still }) => {
    if (!box.current || !disc.current) return;
    if (t - trip.listed > 1) { trip.perches = [...document.querySelectorAll<HTMLElement>("[data-perch]")]; trip.busy = [...document.querySelectorAll(".wall, footer")]; trip.listed = t; }
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;

    let best: HTMLElement | null = null, bestFar = Infinity;
    const spotOf = (el: HTMLElement): Spot | null => {
      const r = el.getBoundingClientRect(), tall = r.width * 1.1;
      if (!r.width || r.bottom < 40 + tall * 0.55 || r.bottom > vh + tall * 0.35) return null;
      return { x: r.left + r.width / 2, y: r.bottom, w: r.width, disc: el.dataset.disc ? 1 : 0 };
    };
    for (const el of trip.perches) {
      const s = spotOf(el);
      if (!s) continue;
      // It stays where it is unless another perch is clearly nearer the middle.
      const far = Math.abs(s.y - vh * 0.5) - (el === trip.to ? 140 : 0);
      if (far < bestFar) { best = el; bestFar = far; }
    }
    // The corner is free unless the wall of mascots or the footer, which has its own, reaches it.
    const free = () => vw >= 1440 && window.scrollY > vh * 0.9 && !trip.busy.some((el) => { const r = el.getBoundingClientRect(); return r.top < vh - 20 && r.bottom > vh - 130; });
    const to = best ?? (free() ? "corner" : null);
    const aim: Spot = best ? spotOf(best)! : to === "corner" ? { x: vw - 62, y: vh - 14, w: 84, disc: 1 } : { ...trip.now, y: vh + 160, disc: 0 };

    if (to !== trip.to) {
      const first = trip.to === undefined;
      trip.from = first ? { ...aim, y: aim.y } : { ...trip.now };
      trip.began = first ? -9 : t;
      trip.to = to;
    }
    if (best) {
      const nextLook = best.dataset.perch as LookName, nextFace = best.dataset.face as Face;
      if (nextLook !== look) setLook(nextLook);
      if (nextFace !== face) setFace(nextFace);
      if (best.dataset.disc) disc.current.style.background = best.dataset.disc;
    } else {
      if (face !== "open") setFace("open");
      disc.current.style.background = "#fff4de";
    }

    const k = still ? 1 : clamp((t - trip.began) / JUMP), e = ease(k), up = Math.sin(k * Math.PI);
    const dx = aim.x - trip.from.x, dy = aim.y - trip.from.y;
    const spot: Spot = { x: mix(trip.from.x, aim.x, e), y: mix(trip.from.y, aim.y, e) - up * Math.min(130, 30 + Math.hypot(dx, dy) * 0.18), w: mix(trip.from.w, aim.w, e), disc: mix(trip.from.disc, aim.disc, e) };
    trip.now = { ...spot };
    box.current.style.visibility = to === null && k === 1 ? "hidden" : "visible";
    // On a perch that scrolls it belongs to the page, so it never trails behind. In a pinned scene or the corner it stays on the screen.
    const onPage = !!best && !best.closest(".scene-stage, .story-stage");
    box.current.style.position = onPage ? "absolute" : "fixed";
    box.current.style.transform = `translate(${spot.x}px, ${spot.y + (onPage ? window.scrollY : 0)}px) scale(${spot.w / 100}) rotate(${clamp(dx / 40, -14, 14) * up}deg)`;
    // On a perch the disc is cut off at the floor.
    disc.current.style.clipPath = best ? "inset(0 0 14px)" : "none";
    disc.current.style.transform = `scale(${spot.disc})`;
  });

  return (
    <div ref={box} className="companion" aria-hidden="true" onClick={() => mascot.current?.cheer()}>
      <div ref={disc} className="companion-disc" />
      <Mascot ref={mascot} look={look} face={face} viewBox="-20 -4 140 154" />
    </div>
  );
}
