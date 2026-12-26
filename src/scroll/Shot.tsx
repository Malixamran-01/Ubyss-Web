import "./scroll.css";
import type { ReactNode } from "react";

/** Real screens of the app, taken with a made-up company. A phone gets the app’s own phone layout where there is one. */
export const SHOTS = {
  home: { alt: "Ubyss home: what needs you, what is running and what was spent this month", phone: true },
  editor: { alt: "The workflow editor: a router sends a message to billing, bug or general", phone: true },
  map: { alt: "A running task as a map of steps, with a reply waiting for approval", phone: true },
  task: { alt: "A finished brief, ready to approve, beside the list of tasks", phone: true },
  inbox: { alt: "The inbox: five drafts waiting for a yes", phone: true },
  insights: { alt: "Spending per day, by workspace and by connection", phone: true },
  catalogue: { alt: "The list of connections you can add", phone: false },
} as const;
export type ShotName = keyof typeof SHOTS;

export function Shot({ name, eager = false, className }: { name: ShotName; eager?: boolean; className?: string }) {
  const { alt, phone } = SHOTS[name];
  return (
    <picture className={className}>
      {phone && <source media="(max-width: 640px)" srcSet={`/shots/${name}-phone.webp`} width={780} height={1120} />}
      <img src={`/shots/${name}.webp`} srcSet={`/shots/${name}-small.webp 1120w, /shots/${name}.webp 2048w`} sizes="(max-width: 900px) 100vw, 1100px" width={1280} height={800} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
    </picture>
  );
}

/** A place for the travelling mascot to stand. Its width is the mascot’s width, and its bottom edge is the floor. */
export function Perch({ look, face = "open", disc, className = "" }: { look: string; face?: string; disc?: string; className?: string }) {
  return <i className={`perch ${className}`} data-perch={look} data-face={face} data-disc={disc} aria-hidden="true" />;
}

export function AppWindow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`app-window ${className}`}>{children}</div>;
}
