import type { LookName } from "../mascot/looks";
import { MascotDisc } from "../mascot/Mascot";
import { CopyCommand } from "./CopyCommand";

export function ServerBand({ title, look = "moon" }: { title: string; look?: LookName }) {
  return (
    <section className="band bg-navy on-dark server">
      <div className="wrap split">
        <div>
          <h2 className="h2">{title}</h2>
          <CopyCommand command="docker compose up -d --build --wait" />
          <p className="server-guide"><a href="/docs/quick-start">Read the setup guide</a></p>
        </div>
        <div className="server-art"><MascotDisc look={look} face={look === "moon" ? "shut" : "open"} fill="#869fff" /></div>
      </div>
    </section>
  );
}
