---
title: "Let an agent run Ubyss"
summary: "A plugin for Claude Code, Codex and others"
group: "Developers"
order: 704
look: bear
words: "plugin skill claude code codex mcp operate build workflow assistant"
---

With the Ubyss plugin, your own agent can build workflows, start tasks, read costs and tell you what is waiting. You can ask it things like *build a workflow that researches a topic, has it reviewed and waits for my approval*.

It has two parts: a skill that teaches the agent how Ubyss works, and an MCP server with the tools.

## Claude Code

Use the project's address or its folder on your computer.

```text
/plugin marketplace add <the project's address or folder>
```

```text
/plugin install ubyss@ubyss
```

Restart Claude Code, then run `/mcp` to check that it's connected.

## Codex

Copy the skill:

```sh
cp -r plugins/ubyss/skills/ubyss ~/.codex/skills/ubyss
```

Then add the server to `~/.codex/config.toml`:

```toml
[mcp_servers.ubyss]
command = "node"
args = ["/absolute/path/to/plugins/ubyss/mcp/ubyss-mcp.mjs"]
env_vars = ["UBYSS_URL", "UBYSS_TOKEN"]
```

Any other MCP client can run the same file with Node 18 or newer.

## Connect it to your Ubyss

Ask the agent to *connect to Ubyss*. It opens a page with a code.

1. Check that the code matches the one the agent shows
2. Untick anything it shouldn't do
3. Choose **Allow**

It gets its own token, which ends after 90 days. Remove it at any time in **Settings**, **Access tokens**. For a server that isn't on your computer, say *connect to Ubyss at https://ubyss.example.com*.

> Untick **Approve tasks and answer their questions** unless you want the agent to approve work for you. Each decision it makes is recorded with the token's name.
