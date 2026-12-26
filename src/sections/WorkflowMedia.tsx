import "./workflows.css";
import { useRef, useState } from "react";
import type { LookName } from "../mascot/looks";
import { Mascot, type MascotHandle } from "../mascot/Mascot";

const SCENES: { look: LookName; color: string }[] = [{ look: "astronaut", color: "#65bafa" }, { look: "dino", color: "#ffcf39" }, { look: "butterfly", color: "#ff92bf" }];

export function WorkflowMedia() {
  const [scene, setScene] = useState(0);
  const [crop, setCrop] = useState(false);
  const [flip, setFlip] = useState(false);
  const [caption, setCaption] = useState(true);
  const actor = useRef<MascotHandle>(null);
  const { look, color } = SCENES[scene]!;
  const edits = [
    { name: "Crop it", hint: "closer in", on: crop, set: () => setCrop(!crop) },
    { name: "Flip it", hint: "left to right", on: flip, set: () => setFlip(!flip) },
    { name: "Caption it", hint: "words on top", on: caption, set: () => setCaption(!caption) },
  ];
  return (
    <section className="band bg-coral">
      <div className="wrap">
        <div className="split"><h2 className="h2">It makes pictures, video and sound too</h2><p className="lead">Connect a model that makes them. Then crop, resize, trim, join and caption inside the same workflow, at no extra cost</p></div>
        <div className="studio">
          <div className="frame" style={{ background: color }} role="img" aria-label={`A picture of the ${look} mascot${crop ? ", cropped" : ""}${flip ? ", flipped" : ""}${caption ? ", with a caption" : ""}`}>
            <div className="frame-art" style={{ transform: `scale(${(crop ? 1.6 : 1) * (flip ? -1 : 1)}, ${crop ? 1.6 : 1})` }}><div className="frame-ground" /><Mascot ref={actor} look={look} viewBox="-14 -2 140 154" /></div>
            <div className={`frame-text ${caption ? "" : "off"}`}>New this week</div>
          </div>
          <div>
            <div className="edits" role="group" aria-label="Edit the picture">{edits.map((e) => <button key={e.name} type="button" className="pick" aria-pressed={e.on} onClick={e.set}><b>{e.name}</b><span>{e.hint}</span></button>)}</div>
            <button type="button" className="btn ink big" style={{ marginTop: 24 }} onClick={() => { setScene((scene + 1) % SCENES.length); actor.current?.hop(); }}>Make another picture</button>
          </div>
        </div>
      </div>
    </section>
  );
}
