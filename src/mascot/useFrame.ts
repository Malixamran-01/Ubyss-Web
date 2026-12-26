import { useEffect, useRef, type RefObject } from "react";

export interface FrameInfo {
  /** Where the pointer is on the page, or null before it has moved. */
  pointer: { x: number; y: number } | null;
  /** True when the visitor asked for less motion: draw the end state, without movement. */
  still: boolean;
}
type Frame = (seconds: number, info: FrameInfo) => void;

// One clock for the whole page. It only ticks while something animated is on screen.
const running = new Set<RefObject<Frame>>();
const info: FrameInfo = { pointer: null, still: false };
let request = 0;

export const now = () => performance.now() / 1000;
export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function tick() {
  info.still = prefersStill();
  const t = now();
  for (const frame of running) frame.current(t, info);
  request = running.size ? requestAnimationFrame(tick) : 0;
}

if (typeof window !== "undefined") {
  window.addEventListener("pointermove", (e) => { info.pointer = { x: e.clientX, y: e.clientY }; }, { passive: true });
}

/** Call `frame` on every animation frame while `target` is near the screen. */
export function useFrame(target: RefObject<Element | null>, frame: Frame) {
  const latest = useRef(frame);
  useEffect(() => { latest.current = frame; });
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    // A nested <svg> has no box of its own to observe in every browser, so watch the outer one.
    const watched = (el instanceof SVGElement && el.ownerSVGElement) || el;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        running.add(latest);
        if (!request) request = requestAnimationFrame(tick);
      } else running.delete(latest);
    }, { rootMargin: "120px" });
    seen.observe(watched);
    return () => { seen.disconnect(); running.delete(latest); };
  }, [target]);
}
