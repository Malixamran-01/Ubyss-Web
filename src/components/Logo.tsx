import { LOGOS, type LogoName } from "../data/logos";

export function Logo({ name, className }: { name: LogoName; className?: string }) {
  return <svg viewBox={LOGOS[name].box} className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: LOGOS[name].body }} />;
}
