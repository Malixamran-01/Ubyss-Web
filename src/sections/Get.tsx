import { SoonButton } from "../components/ComingSoon";
import { Picker, type PickerItem } from "../components/Picker";

const WAYS: PickerItem[] = [
  { name: "Your own server", hint: "your data stays with you", look: "hardhat", title: "Run it yourself", text: "It starts with one command on any computer with Docker. Ubyss is not open source, so running it needs our permission", action: <div className="row"><SoonButton topic="access">Ask for access</SoonButton><a href="/docs/quick-start" className="btn pale" style={{ marginTop: 16 }}>Setup guide</a></div> },
  { name: "Ubyss Cloud", hint: "by invitation", look: "cloud", title: "Let us host it", text: "Nothing to install. We are opening it to a few people at a time", action: <a href="/pricing#invite" className="btn navy">Ask for an invite</a> },
  { name: "Desktop app", hint: "coming soon", look: "headphones", title: "Ubyss in its own window", text: "It runs the server on your computer and opens it like any other app", action: <SoonButton topic="desktop">Download</SoonButton> },
  { name: "Phone app", hint: "coming soon", look: "tennis", title: "Approve from your phone", text: "See what is waiting on you, answer it and start a task", action: <SoonButton topic="phone">Get the app</SoonButton> },
];

export function Get() {
  return <section className="hero bg-orange" style={{ minHeight: 820 }}><Picker label="Ways to get Ubyss" items={WAYS}><h1 className="h1">Pick a place to start</h1></Picker></section>;
}
