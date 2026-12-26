---
title: "What Ubyss is"
summary: "The idea, the parts and the words used in these docs"
group: "Start here"
order: 101
look: detective
words: "overview introduction concepts words meaning role workspace task connection"
---

Ubyss is where a team builds AI workflows, runs them, and stays in charge of what they do and cost. You connect the models, apps and agents you already use, put them together as steps, and start the work from a form, a schedule, a message or another system.

It doesn't replace your models or your apps. It connects them, runs them as one piece of work, and keeps the limits, approvals and records in one place.

<figure><picture><source media="(max-width: 640px)" srcset="/shots/home-phone.webp"><img src="/shots/home.webp" alt="The home screen" loading="lazy" decoding="async"></picture><figcaption>The home screen, with sample data</figcaption></figure>

## How the parts fit together

1. A **connection** is one outside thing Ubyss can use, such as Claude, your Slack or your n8n
2. A **workspace** is an area for one kind of work, with its own people, budget and rules
3. A **role** is a seat in a workspace, such as Writer or Researcher. You choose which connection and model fills it
4. A **workflow** is a set of steps that call those roles
5. A **task** is one run of a workflow, started with a **brief**

Steps call roles, not models. When you want a different model, you change the role once and every workflow that uses it carries on working.

## Words you will meet

| Word | What it means | Example |
| --- | --- | --- |
| Organisation | Your team and everything it owns | Tidewater Supply Co. |
| Workspace | An area for one kind of work | Customer support |
| Connection | One outside system, with its key, prices and limits | Claude, our Slack |
| Role | A seat in a workspace, filled by a connection | Triager |
| Workflow | The saved steps | Reply to a customer |
| Brief | What you fill in to start a task | The customer's message |
| Task | One run of a workflow | Refund for order 4412 |
| Step rail | The row of short segments that shows each step of a task | |
| Trace | The full record of a task: calls, times, costs and decisions | |
| Trigger | What starts tasks without anyone pressing a button | Every weekday at 9 |
| Rule | What a connection may do: Allow, Ask first or Never | Ask first before sending email |

The API calls workflows **task types**. They are the same thing.

## What happens when a task runs

1. Ubyss checks that the workflow uses nothing it isn't allowed to use, and that the budget can cover it
2. Each step holds its likely cost before it starts, then settles the real cost afterwards
3. Every result is saved, so a restart carries on where the task stopped
4. Approvals and questions wait in the inbox of the person who can answer them
5. The result, files, cost and trace stay with the task

## Where to go next

- [Install Ubyss](/docs/quick-start)
- [Run your first task](/docs/first-task) without spending anything
- [Build a workflow](/docs/build-a-workflow)
