import "./connections.css";
import { useRef, useState } from "react";
import { APPS } from "../data/apps";
import { MascotDisc, type MascotHandle } from "../mascot/Mascot";

const ALL = Object.entries(APPS).flatMap(([group, names]) => names.map((name) => ({ name, group }))).sort((a, b) => a.name.localeCompare(b.name));

export function ConnectionsSearch() {
  const [text, setText] = useState("");
  const [group, setGroup] = useState("All");
  const seeker = useRef<MascotHandle>(null);
  const query = text.trim().toLowerCase();
  const found = ALL.filter((a) => (group === "All" || a.group === group) && a.name.toLowerCase().includes(query));
  return (
    <section className="band">
      <div className="wrap">
        <div className="split"><h2 className="h2">Look for yours</h2><div><label className="field-label" htmlFor="find">Search apps</label><input id="find" type="search" className="field" value={text} onChange={(e) => { setText(e.target.value); seeker.current?.hop(); }} /></div></div>
        <div className="filters" role="group" aria-label="Filter by kind">{["All", ...Object.keys(APPS)].map((g) => <button key={g} type="button" className="btn pale" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
        <ul className="apps">{found.map((a) => <li key={a.name}>{a.name}<span>{a.group}</span></li>)}</ul>
        <div className="found"><MascotDisc ref={seeker} look={found.length ? "detective" : "cloud"} face={found.length ? "open" : "shut"} /><span aria-live="polite">{found.length ? "These are some of the hundreds in the catalogue. Any MCP server or web API works too" : "Not on this page. Connect it with its MCP server or its web API"}</span></div>
      </div>
    </section>
  );
}
