---
title: "Connect an outside agent"
summary: "Claude Code, Codex and A2A agents"
group: "Connections"
order: 405
look: bear
words: "a2a agent card claude code codex cli permissions folders bridge"
---

An outside agent plans its own work and uses its own tools. It fills an **agent** role and is called by an [Agent step](/docs/ai-agents#outside-agents).

## An agent that speaks A2A

A2A is an open standard for agents to work together. Any agent that publishes an Agent Card works.

1. Add an **A2A agent** connection
2. Paste the agent's address
3. Choose one of its skills when you fill a role

Its questions come to your inbox, and its progress shows in the task when it streams.

## A command-line agent on your computer

Claude Code, Codex and Copilot can run on your own computer through the [Local Bridge](/docs/your-own-plan).

## A command-line agent on the server

This is for shared and unattended work. It needs an API key on the connection, and the person who runs the server must allow it:

```ini
UBYSS_CLI_AGENTS=claude-code,codex
```

A server never uses anyone's subscription sign-in.

## What the agent may do

By default a command-line agent can read files in its own empty folder, which is deleted after the task. Allow more under **Tool permissions**:

| Permission | Allow it when |
| --- | --- |
| Search the web | It has to find things out |
| Read web pages | It has to open links |
| Change files in its folders | It edits a document you keep |
| Create files in its folders | It writes new ones |
| Run commands | You trust it with the whole computer it runs on |

Anything not ticked is refused.

To let it keep working on the same document, name the folder under **Folders it may use**. The folder must exist on the computer where the agent runs.

> **Running commands is powerful.** An agent that can run commands can do anything your user account can. Allow it only for work you would trust it with unattended.
