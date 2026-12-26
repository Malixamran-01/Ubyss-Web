import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SOON, type SoonTopic } from "../config";
import { Mascot } from "../mascot/Mascot";

/** The message for something that isn't ready: what it is, what happened to what they typed, and where to go instead. */
export function ComingSoon({ topic, open, onClose }: { topic: SoonTopic; open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const soon = SOON[topic];
  useEffect(() => {
    const el = dialog.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
  }, [open]);
  return (
    <dialog ref={dialog} className="soon" aria-labelledby={title} onClose={onClose} onClick={(e) => { if (e.target === dialog.current) onClose(); }}>
      {open && (
        <>
          <div className="soon-art"><Mascot look="moon" face="shut" /></div>
          <div className="soon-body">
            <h2 id={title} className="h3">{soon.title}</h2>
            <p>{soon.text}</p>
            <div className="row">
              <button type="button" className="btn navy" onClick={onClose}>OK</button>
              <a href={soon.link.href} className="btn dark">{soon.link.name}</a>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

export function SoonButton({ topic, className = "btn navy", children }: { topic: SoonTopic; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>{children}</button>
      <ComingSoon topic={topic} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
