import { Picker, type PickerItem } from "../components/Picker";

const PLACES: PickerItem[] = [
  { name: "In Ubyss", hint: "Waiting on you", look: "puppy", title: "One list of what needs you", text: "Approvals, questions, results and problems from every workspace, newest first" },
  { name: "In Slack or Telegram", hint: "buttons in the chat", look: "headphones", title: "Approve without leaving the chat", text: "Press Approve or Reject, or reply to ask for changes. Your account is linked, so it counts as you" },
  { name: "By email", hint: "reply to answer", look: "rabbit", title: "Answer from your inbox", text: "Email sends the draft. Reply to approve it, reject it or ask for changes" },
  { name: "Let a model decide", hint: "with your criteria", look: "wizard", title: "A model checks, you catch the rest", text: "Write what must be true to approve. When the model is unsure, it asks a person" },
];

export function ProductAnswer() {
  return (
    <section className="band bg-pink">
      <Picker label="Where you can answer" items={PLACES}><h2 className="h2">Answer where you already are</h2></Picker>
    </section>
  );
}
