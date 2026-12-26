import "./product.css";
import { useRef, useState } from "react";
import { Mascot } from "../mascot/Mascot";
import { useFrame } from "../mascot/useFrame";
import { Wave } from "./ProductDive";

const CALLS = [
  ["09:41", "Research desk", "Claude", "Write the draft", "$0.12"],
  ["09:40", "Support", "Ollama", "Sort the ticket", "$0.00"],
  ["09:38", "Engineering", "GitHub", "Read issue 218", "$0.00"],
  ["09:36", "Research desk", "OpenAI", "Take notes", "$0.02"],
  ["09:35", "Content", "n8n", "Schedule the posts", "no price"],
  ["09:31", "Support", "Gmail", "Reply to Priya", "$0.00"],
];

export function ProductLedger() {
  const [row, setRow] = useState(0);
  const book = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLTableRowElement | null)[]>([]);
  const y = useRef<number | null>(null);

  // The reader slides to the line under the pointer.
  useFrame(book, (_, { still }) => {
    const line = rows.current[row];
    if (!line || !book.current || !reader.current) return;
    const r = line.getBoundingClientRect(), want = r.top - book.current.getBoundingClientRect().top + r.height / 2 - 108;
    y.current = y.current === null || still ? want : y.current + (want - y.current) * 0.14;
    reader.current.style.transform = `translateY(${y.current}px)`;
  });

  return (
    <section className="band bg-navy on-dark ledger">
      <Wave color="#1d3a8a" />
      <div className="wrap">
        <div className="split"><h2 className="h2">Every call goes in the book</h2><p className="lead">Which model or tool ran, for whom, and what it cost. A call with no price is marked, never counted as free</p></div>
        <div ref={book} className="book">
          <div ref={reader} className="reader"><Mascot look="detective" viewBox="-14 -2 140 154" /></div>
          <div className="sheet" tabIndex={0} role="region" aria-label="Sample calls">
            <table>
              <thead><tr>{["Time", "Workspace", "Connection", "What it did", "Cost"].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{CALLS.map((c, i) => (
                <tr key={c[0]} ref={(el) => { rows.current[i] = el; }} className={i === row ? "read" : ""} onMouseEnter={() => setRow(i)}><td className="mono">{c[0]}</td><td style={{ fontWeight: 500 }}>{c[1]}</td><td>{c[2]}</td><td>{c[3]}</td><td className="mono">{c[4]}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
