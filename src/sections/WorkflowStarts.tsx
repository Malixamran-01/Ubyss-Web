import { Picker, type PickerItem } from "../components/Picker";

const STARTS: PickerItem[] = [
  { name: "On a schedule", hint: "Mondays at 9:00", look: "sunrise", title: "Every Monday, before you sit down", text: "Pick the days, the time and the time zone. The result lands in your inbox" },
  { name: "When something happens", hint: "a new email, row or issue", look: "hardhat", title: "New issue, new task", text: "Watch GitHub, Gmail, Google Sheets, Google Drive, a database or a feed. The same event never starts a task twice" },
  { name: "From another system", hint: "a webhook", look: "lightning", title: "Another system calls, a task begins", text: "The brief fills itself from the data that arrives, and the answer can go straight back" },
  { name: "From a chat", hint: "Slack, Telegram or email", look: "headphones", title: "Ask in the channel", text: "The answer comes back in the same thread, with Approve and Reject buttons" },
];

export function WorkflowStarts() {
  return (
    <section className="band bg-mint">
      <Picker label="Ways to start a task" items={STARTS}><h2 className="h2">It can start without you</h2><p className="lead">Tasks run with the permissions, budget and rules of the person who set them up</p></Picker>
    </section>
  );
}
