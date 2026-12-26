---
title: "Use agents"
summary: "A model with tools, or an agent of your own"
group: "Build workflows"
order: 308
look: bear
words: "agent assistant tools memory autonomous claude code a2a turns"
---

Ubyss has two kinds of agent step.

| | Built-in agent | Agent |
| --- | --- | --- |
| Who does the work | One of your models | An outside agent, such as Claude Code |
| What it can use | The tools and workflows you list | Its own tools, plus what the task allows |
| Best for | Answering with your apps' data | Coding, long research, work on your computer |

## The built-in agent

Give a model a job and some tools. It calls them until it has an answer.

1. Add a **Built-in agent** step and choose a model role
2. Write what it should do
3. Add tools: one tool, every tool of a role, or a workflow in this workspace
4. Set the most turns, from 1 to 30. The default is 8

Every call follows your [rules](/docs/rules). The model never sees a tool set to *Never*. A tool set to *Ask first* waits for a person. Each turn is held against the budget before it runs.

### Memory

Give the step a memory key to remember earlier conversations, such as `customer:{{input.email}}`. It keeps the last 20 messages for that key, or as many as you set, from 2 to 100.

## Outside agents

An **Agent** step hands the job to an agent you connected and waits, however long that takes. [Connect one first](/docs/outside-agents)

- Its questions come to the inbox, or you can have the step fail when it asks
- **Files for the agent** sends files along
- **Most it may cost** holds that amount while the agent works
- It gives up after an hour unless you change that, up to 7 days

While it runs, the agent gets a key to its own task only. With it the agent can read the brief and finished steps, see how much money is left, and call the tools you allow. The calls appear under the agent's step with their cost.

## Keep agents safe

- Give an agent only the tools the job needs
- Put an approval after it and before anything that sends or publishes
- Set a budget for each task
- Leave writing tools on *Ask first* until you trust the workflow
