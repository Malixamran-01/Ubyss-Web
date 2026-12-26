import { useRef, useState, type ReactNode } from "react";
import type { LookName } from "../mascot/looks";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

export interface PickerItem { name: string; hint: string; look: LookName; title: string; text: string; action?: ReactNode }

/** A list of choices beside the mascot, which dresses for the one you pick. `children` is the heading above the list. */
export function Picker({ label, items, children }: { label: string; items: PickerItem[]; children: ReactNode }) {
  const [at, setAt] = useState(0);
  const mascot = useRef<MascotHandle>(null);
  const item = items[at]!;
  return (
    <div className="wrap split middle">
      <div>
        {children}
        <div className="picker-list" role="group" aria-label={label}>
          {items.map((it, i) => (
            <button key={it.name} type="button" className="pick" aria-pressed={i === at} onClick={() => { setAt(i); mascot.current?.hop(); }}>
              <b>{it.name}</b><span>{it.hint}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="picker-stage">
        <MascotDisc ref={mascot} look={item.look} />
        <div className="picker-card" aria-live="polite"><strong>{item.title}</strong><p>{item.text}</p>{item.action}</div>
      </div>
    </div>
  );
}
