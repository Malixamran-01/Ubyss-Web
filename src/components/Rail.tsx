export type StepState = "done" | "waiting" | "running" | "todo";

/** One short segment per step: done, waiting on a person, running or still to come. */
export function Rail({ states }: { states: StepState[] }) {
  return <div className="rail" aria-hidden="true">{states.map((s, i) => <span key={i} className={s} />)}</div>;
}
