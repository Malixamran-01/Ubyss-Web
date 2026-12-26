import { useId, useState } from "react";

/** Short facts, all open on a wide screen. On a phone they fold to their headings, and one opens at a time. */
export function Facts({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(-1);
  const id = useId();
  return (
    <div className="facts ruled">{items.map(([title, text], i) => (
      <div key={title}>
        <h3 className="h3">
          <span className="wide-only">{title}</span>
          <button type="button" className="phone-only fact-toggle" aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={() => setOpen(i === open ? -1 : i)}>{title}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
        </h3>
        <p id={`${id}-${i}`} className={i === open ? "open" : ""}>{text}</p>
      </div>
    ))}</div>
  );
}
