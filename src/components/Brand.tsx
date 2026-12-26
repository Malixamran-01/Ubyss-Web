import { Mascot } from "../mascot/Mascot";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="/" className="brand" aria-label="Ubyss home">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <rect width="120" height="120" fill={light ? "#3A62C8" : "#1D3A8A"} />
        <Mascot width="120" height="120" viewBox="0 0 120 120" overflow="hidden" />
      </svg>
      ubyss
    </a>
  );
}
