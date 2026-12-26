import { useEffect, useId, useImperativeHandle, useRef, useState, type CSSProperties, type Ref, type SVGProps } from "react";
import { LOOKS, type Look, type LookName } from "./looks";
import { now, useFrame } from "./useFrame";

export type Face = "open" | "happy" | "shut";
export interface MascotHandle {
  svg: SVGSVGElement | null;
  hop: () => void;
  /** Hop and smile for a moment. */
  cheer: (ms?: number) => void;
}
interface MascotProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  ref?: Ref<MascotHandle>;
  look?: LookName | null;
  face?: Face;
  tail?: boolean;
}

const INK = "#101014";
const CREAM = "#FFF4DE";
const TAIL = "M80 94Q100 94 100 76V58";

const settle = (x: number) => { const p = Math.max(0, Math.min(1, x)); return 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2; };

function Layer({ look, part }: { look: Look; part: "back" | "hood" | "front" }) {
  const art = look[part];
  if (!art) return null;
  return (
    <g transform={`translate(${50 + (look.dx ?? 0)} ${99 + (look.dy ?? 0)}) scale(1.08 1.09) translate(-48 -79)`}>
      <g data-costume="" dangerouslySetInnerHTML={{ __html: art }} />
    </g>
  );
}

function Tail({ color, width }: { color: string; width: number }) {
  return (
    <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d={TAIL} />
      <circle cx="100" cy="45" r="10" />
    </g>
  );
}

/** The Ubyss mascot. It breathes, blinks, follows the pointer and changes costume when `look` changes. */
export function Mascot({ ref, look = null, face = "open", tail = true, viewBox = "-14 -12 140 164", ...svgProps }: MascotProps) {
  const svg = useRef<SVGSVGElement>(null);
  const body = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const tailRef = useRef<SVGGElement>(null);
  const [cheering, setCheering] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();
  const mind = useRef({ x: -5, y: 0, hopAt: -9, popAt: -9, look, seed: ([...id].reduce((n, c) => n + c.charCodeAt(0), 0) * 0.73) % 3 }).current;
  const mood = cheering ? "happy" : face;
  const costume = look ? LOOKS[look] : null;

  if (mind.look !== look) { mind.look = look; if (typeof window !== "undefined") mind.popAt = now(); }
  useEffect(() => () => clearTimeout(timer.current), []);

  useImperativeHandle(ref, () => ({
    get svg() { return svg.current; },
    hop: () => { mind.hopAt = now(); },
    cheer: (ms = 900) => {
      mind.hopAt = now();
      setCheering(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCheering(false), ms);
    },
  }), [mind]);

  useFrame(svg, (t, { pointer, still }) => {
    let toX = -5, toY = 0;
    if (pointer && !still && svg.current) {
      const box = svg.current.getBoundingClientRect();
      const dx = pointer.x - (box.left + box.width * 0.5), dy = pointer.y - (box.top + box.height * 0.55);
      const far = Math.hypot(dx, dy) || 1, pull = Math.min(1, far / 160);
      toX = -7 + 15 * (dx / far) * pull;
      toY = 9 * (dy / far) * pull;
    }
    mind.x += (toX - mind.x) * 0.14;
    mind.y += (toY - mind.y) * 0.14;
    const shiftX = costume?.ex ?? 0, shiftY = costume?.ey ?? 0;
    const beat = (t + mind.seed) % 3.7;
    const lid = still || mood !== "open" ? 1 : beat < 0.16 ? 0.1 : 1;
    const hop = still ? 9 : (t - mind.hopAt) / 0.5;
    const lift = hop > 0 && hop < 1 ? -26 * Math.sin(hop * Math.PI) : 0;
    const land = hop >= 1 && hop < 1.5 ? (1.5 - hop) * 0.2 : 0;
    const tall = (still ? 1 : 1 + 0.014 * Math.sin(t * 2.1 + mind.seed)) - land;
    body.current?.setAttribute("transform", `translate(50 ${150 + lift}) scale(${1 + (1 - tall) * 0.8} ${tall}) translate(-50 -150)`);
    eyes.current?.setAttribute("transform", `translate(${mind.x + shiftX} ${mind.y + shiftY + 81 * (1 - lid)}) scale(1 ${lid})`);
    tailRef.current?.setAttribute("transform", `rotate(${still ? 0 : mood === "happy" ? 11 * Math.sin(t * 9) : 5 * Math.sin(t * 2.2 + mind.seed)} 80 94)`);
    const pop = still ? 1 : Math.max(0.01, settle((t - mind.popAt) / 0.32));
    svg.current?.querySelectorAll("[data-costume]").forEach((g) => g.setAttribute("transform", `translate(48 55) scale(${pop}) translate(-48 -55)`));
  });

  const curve = { fill: "none", stroke: CREAM, strokeWidth: 4.5, strokeLinecap: "round" } as const;
  return (
    <svg ref={svg} viewBox={viewBox} aria-hidden="true" overflow="visible" {...svgProps}>
      <g ref={body}>
        {costume && <Layer key={`${look}-back`} look={costume} part="back" />}
        {tail && <g ref={tailRef}><Tail color="#0B0B0C" width={11} /><Tail color={CREAM} width={6} /></g>}
        <ellipse cx="50" cy="102" rx="40" ry="48" fill={INK} />
        {costume && <Layer key={`${look}-hood`} look={costume} part="hood" />}
        <g ref={eyes} transform="translate(-5 0)">
          <g transform="rotate(-18 64 82)">
            {mood === "open" && <><rect x="55" y="70" width="9" height="21" rx="4.5" fill={CREAM} /><rect x="70" y="70" width="9" height="21" rx="4.5" fill={CREAM} /></>}
            {mood === "happy" && <><path d="M51 84Q56.5 73 62 84" {...curve} /><path d="M69 84Q74.5 73 80 84" {...curve} /></>}
            {mood === "shut" && <><path d="M51 81Q56.5 87 62 81" {...curve} /><path d="M69 81Q74.5 87 80 81" {...curve} /></>}
          </g>
        </g>
        {costume && <Layer key={`${look}-front`} look={costume} part="front" />}
      </g>
    </svg>
  );
}

/** The mascot standing in a coloured circle, cut off by its edge. */
export function MascotDisc({ ref, fill, className, style, discOpacity = 1, ...mascot }: Omit<MascotProps, "style"> & { fill?: string; style?: CSSProperties; discOpacity?: number }) {
  const clip = useId();
  const color = fill ?? (mascot.look ? LOOKS[mascot.look].bg : CREAM);
  return (
    <svg viewBox="-20 14 140 140" aria-hidden="true" className={`disc ${className ?? ""}`} style={style}>
      <defs><clipPath id={clip}><circle cx="50" cy="84" r="66" /></clipPath></defs>
      <circle cx="50" cy="84" r="66" fill={color} className="disc-fill" style={{ opacity: discOpacity }} />
      <g clipPath={`url(#${clip})`}><Mascot ref={ref} tail={false} {...mascot} x="-20" y="14" width="140" height="140" viewBox="-20 14 140 140" /></g>
    </svg>
  );
}
