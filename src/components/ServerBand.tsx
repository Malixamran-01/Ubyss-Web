import type { LookName } from "../mascot/looks";
import { MascotDisc } from "../mascot/Mascot";
import { CopyCommand } from "./CopyCommand";

export function ServerBand({ title, look = "moon" }: { title: string; look?: LookName }) {
  return (
    <section className="band bg-navy on-dark">
      <div className="wrap split">
        <div>
          <h2 className="h2" style={{ marginBottom: 36 }}>{title}</h2>
          <CopyCommand command="docker compose up -d --build --wait" />
          <p style={{ marginTop: 20 }}><a href="/docs/quick-start">Read the setup guide</a></p>
        </div>
        <div style={{ justifySelf: "end", width: "min(100%, 260px)" }}><MascotDisc look={look} face={look === "moon" ? "shut" : "open"} fill="#869fff" /></div>
      </div>
    </section>
  );
}
