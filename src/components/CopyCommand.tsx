import { useState } from "react";

export function useCopy() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setState("copied"); } catch { setState("failed"); }
    setTimeout(() => setState("idle"), 1800);
  };
  return { copy, label: state === "copied" ? "Copied" : state === "failed" ? "Can’t copy" : "Copy" };
}

export function CopyCommand({ command, tone = "cream" }: { command: string; tone?: "cream" | "ink" | "navy" }) {
  const { copy, label } = useCopy();
  return (
    <div className="command">
      <code tabIndex={0}>{command}</code>
      <button type="button" className={`btn ${tone}`} onClick={() => copy(command)}><span aria-live="polite">{label}</span></button>
    </div>
  );
}
