---
title: "Approve work"
summary: "Approve, ask for changes, or let a model decide"
group: "Use Ubyss"
order: 203
look: crown
words: "approval approve reject changes review human decider second person urgent"
---

An approval stops a task until someone agrees. Put one before any step that sends, posts, pays for or deletes something.

## Your three answers

| Answer | What happens |
| --- | --- |
| **Approve** | The task carries on |
| **Ask for changes** | The steps behind the draft run again with your note, then it asks you again |
| **Reject** | The task stops as cancelled, unless the workflow has a path for it |

You can answer in the inbox, in the task, or from a linked [Slack, Telegram or email channel](/docs/slack-telegram-email).

## Add an approval to a workflow

1. In the editor, choose **Add**, then **Approval** under People
2. Give it a title, such as *Send this reply*
3. Under **Show the approver**, put what the person needs to see, usually the draft
4. Choose which steps run again when they ask for changes
5. Turn on urgent if it should reach people during quiet hours

The editor warns you when a step writes to another system and no approval comes before it.

## Have a second person approve

In the workspace's **Settings**, turn on **Someone else approves**. The person who started a task can then no longer approve it. Answers to an agent's questions are not affected.

## Let a model decide

Some checks are simple enough for a model. In the approval step, set **Who decides** to **A model**, choose a role, and write under **Approve when** what must be true.

The model sees only what the approval shows, so include everything it needs to judge. It approves, rejects or asks for changes, and gives its reason. When it isn't sure, the approval goes to a person. You can have it reject instead.

After one round of changes it asked for itself, its next doubt goes to a person, so a model can't keep a task going in circles. The trace names the role that decided and what the decision cost.

## Ask someone outside your team

An approval is for people with an account. To ask a customer or a supplier, use an **Ask** step. It sends a question by email or to a channel, with a link that works once.

- The reply can be words, a choice or a few fields
- The task waits up to 72 hours unless you change it, from 1 hour to 30 days
- When nobody answers in time, the step fails. Give it an **On failure** path to handle that

Asking by email needs [email set up on the server](/docs/put-it-online#set-up-email).
