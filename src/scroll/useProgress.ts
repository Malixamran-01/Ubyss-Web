import { useRef, type RefObject } from "react";
import { useFrame } from "../mascot/useFrame";

export const clamp = (n: number, low = 0, high = 1) => Math.max(low, Math.min(high, n));
export const mix = (from: number, to: number, k: number) => from + (to - from) * k;
export const ease = (x: number) => { const p = clamp(x); return p * p * (3 - 2 * p); };

/**
 * How far the page has scrolled through a section, from 0 to 1, written to the section as `--p`.
 * "pinned": from the moment it sticks to the top until it lets go. "passing": from entering at the bottom to leaving at the top.
 */
export function useProgress(section: RefObject<HTMLElement | null>, mode: "pinned" | "passing", draw?: (p: number, info: { still: boolean }) => void) {
  const at = useRef<number | null>(null);
  useFrame(section, (_, { still }) => {
    const el = section.current;
    if (!el) return;
    const box = el.getBoundingClientRect(), height = window.innerHeight;
    const want = clamp(mode === "pinned" ? -box.top / Math.max(1, box.height - height) : (height - box.top) / (height + box.height));
    // A little lag takes the steps out of a mouse wheel.
    at.current = at.current === null || still || Math.abs(want - at.current) < 0.0005 ? want : at.current + (want - at.current) * 0.2;
    el.style.setProperty("--p", at.current.toFixed(4));
    draw?.(at.current, { still });
  });
}
