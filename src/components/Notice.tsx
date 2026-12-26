import { useRef, type ReactNode } from "react";
import type { LookName } from "../mascot/looks";
import { MascotDisc, type Face, type MascotHandle } from "../mascot/Mascot";

/** A whole page with one thing to say. */
export function Notice({ title, text, look, face, children }: { title: string; text: string; look: LookName; face?: Face; children?: ReactNode }) {
  const mascot = useRef<MascotHandle>(null);
  return (
    <section className="hero bg-navy on-dark">
      <div className="wrap split middle">
        <div><h1 className="h1">{title}</h1><p className="lead">{text}</p><div className="row" style={{ marginTop: 32 }}>{children}</div></div>
        <button type="button" className="poke" style={{ maxWidth: 420, justifySelf: "end" }} aria-label="Make the mascot jump" onClick={() => mascot.current?.cheer()}><MascotDisc ref={mascot} look={look} face={face} fill="#ffcf39" /></button>
      </div>
    </section>
  );
}
