import { Picker, type PickerItem } from "../components/Picker";

const KINDS: PickerItem[] = [
  { name: "Models", hint: "write, read and decide", look: "wizard", title: "Claude, OpenAI, Gemini, Mistral, Groq", text: "Or run open models on your own computer, inside Ubyss or through Ollama" },
  { name: "Tools", hint: "act in your apps", look: "hardhat", title: "Any MCP server or web API", text: "Give it an address and a key. Each action becomes a step you can place" },
  { name: "Agents", hint: "take on a whole step", look: "astronaut", title: "Claude Code, Codex and agents that speak A2A", text: "They work inside the task, under the same rules and budget" },
  { name: "Automations", hint: "run what you built", look: "lightning", title: "Your published n8n workflows", text: "Or any engine that starts from a webhook" },
  { name: "Knowledge", hint: "answers from your notes", look: "detective", title: "Notes, files and past work", text: "Point it at a folder, such as an Obsidian vault, or let a workflow store documents and search them by meaning" },
  { name: "Channels", hint: "bring people in", look: "headphones", title: "Slack, Telegram and email", text: "Results and approvals go out, new tasks and answers come in" },
];

export function ConnectionsKinds() {
  return <section className="band bg-violet"><Picker label="Kinds of connection" items={KINDS}><h2 className="h2">Six kinds of plug</h2></Picker></section>;
}
