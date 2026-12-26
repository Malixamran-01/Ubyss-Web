---
title: "Use your own plan"
summary: "Claude, ChatGPT and Copilot subscriptions without an API key"
group: "Connections"
order: 404
look: bowler
words: "subscription claude code codex copilot chatgpt plan bridge pair local no api key device"
---

If you already pay for Claude, ChatGPT or GitHub Copilot, tasks **you** start can use that plan.

These connections belong to one person. Tasks that anyone else starts are refused on them, so one plan is never shared by a team. For shared or unattended work, use an [API key](/docs/connect-a-model).

## Claude Code, Codex and GitHub Copilot

The official tool runs on your computer, signed in by you. A small program called the **Local Bridge** connects it to Ubyss. Your sign-in never leaves your computer, and nothing on it needs to be reachable from outside.

### 1. Install and sign in to the tool

Pick the one you have a plan for.

```sh
npm install -g @anthropic-ai/claude-code
```

```sh
npm install -g @openai/codex
```

```sh
npm install -g @github/copilot
```

Run it once and sign in.

### 2. Install the bridge

Your own Ubyss serves it. Use your server's address in place of the example.

```sh
npm install -g https://ubyss.example.com/v1/bridge/ubyss-bridge.tgz
```

### 3. Pair and run

```sh
ubyss-bridge pair https://ubyss.example.com
```

```sh
ubyss-bridge plan add claude
```

```sh
ubyss-bridge run
```

Use `codex` or `copilot` in place of `claude` for the others. Enter the pairing code in **Settings**, **Devices**, then add the connection in Ubyss.

The computer must be on with the bridge running while a task uses it. The [desktop app](/docs/phone-and-desktop#the-desktop-app) runs the bridge for you.

## ChatGPT

**ChatGPT (your plan)** signs you in through OpenAI in a browser window. OpenAI sends that sign-in back to your own computer, so it works only when Ubyss runs there too. On a shared server, use an API key.

## Bridge commands

| Command | What it does |
| --- | --- |
| `ubyss-bridge pair <server>` | Links this computer to a Ubyss |
| `ubyss-bridge plan add <tool>` | Adds Claude Code, Codex or Copilot |
| `ubyss-bridge plan check` | Checks that the tools are installed and signed in |
| `ubyss-bridge model add` | Lets Ubyss use [models on this computer](/docs/local-models#from-ubyss-cloud) |
| `ubyss-bridge target add <name>` | Adds another program or local address |
| `ubyss-bridge target list` | Shows what is offered |
| `ubyss-bridge target remove <name>` | Removes one |
| `ubyss-bridge run` | Connects and stays connected |
| `ubyss-bridge status` | Shows whether it's connected |

Remove a computer in **Settings**, **Devices** and it can no longer connect.
