import "./connections.css";
import { useRef, useState } from "react";
import { APPS } from "../data/apps";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

const ALL = Object.entries(APPS).flatMap(([group, names]) => names.map((name) => ({ name, group }))).sort((a, b) => a.name.localeCompare(b.name));

/** A phone shows this many apps until you ask for the rest. connections.css hides the others. */
const FEW = 10;

export function ConnectionsSearch() {
  const [text, setText] = useState("");
  const [group, setGroup] = useState("All");
  const [all, setAll] = useState(false);
  const seeker = useRef<MascotHandle>(null);
  const query = text.trim().toLowerCase();
  const found = ALL.filter((a) => (group === "All" || a.group === group) && a.name.toLowerCase().includes(query));
  return (
    <section className="band">
      <div className="wrap">
        <div className="split"><h2 className="h2">Look for yours</h2><div><label className="field-label" htmlFor="find">Search apps</label><input id="find" type="search" className="field" value={text} onChange={(e) => { setText(e.target.value); seeker.current?.hop(); }} /></div></div>
        <select className="field phone-only kind-select" aria-label="Kind of app" value={group} onChange={(e) => setGroup(e.target.value)}>{["All", ...Object.keys(APPS)].map((g) => <option key={g} value={g}>{g === "All" ? "All kinds" : g}</option>)}</select>
        <div className="filters" role="group" aria-label="Filter by kind">{["All", ...Object.keys(APPS)].map((g) => <button key={g} type="button" className="btn pale" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
        <ul className={`apps ${all ? "" : "few"}`}>{found.map((a) => <li key={a.name}>{a.name}<span>{a.group}</span></li>)}</ul>
        {!all && found.length > FEW && <button type="button" className="btn pale phone-only show-all" onClick={() => setAll(true)}>Show all {found.length}</button>}
        <div className="found"><MascotDisc ref={seeker} look={found.length ? "detective" : "cloud"} face={found.length ? "open" : "shut"} /><span aria-live="polite">{found.length ? "These are some of the hundreds in the catalogue. Any MCP server or web API works too" : "Not on this page. Connect it with its MCP server or its web API"}</span></div>
      </div>
    </section>
  );
}
