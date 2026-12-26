---
title: "Offer a workflow as a tool"
summary: "Let Claude, ChatGPT or your code call it"
group: "Developers"
order: 703
look: wizard
words: "mcp tool claude desktop server offer expose streamable http"
---

Any workflow can be a tool that other AI apps call through MCP, an open standard for connecting tools. Your budgets, rules and approvals still apply to each call.

## Turn it on

1. Open the workflow in the editor
2. In its settings, turn on **Offer as an MCP tool**
3. Copy the address

```text
https://ubyss.example.com/v1/mcp/<workspace>/<workflow>
```

Leave off the last part to offer every workflow in the workspace that has it turned on.

## Connect a client

The client signs in with an access token that may run tasks.

In Claude Code:

```sh
claude mcp add --transport http tides https://ubyss.example.com/v1/mcp/<workspace> \
  --header "Authorization: Bearer cnc_…"
```

In a client with a settings file:

```json
{
  "mcpServers": {
    "tides": {
      "type": "http",
      "url": "https://ubyss.example.com/v1/mcp/<workspace>",
      "headers": { "Authorization": "Bearer cnc_…" }
    }
  }
}
```

An app that runs in the cloud can't reach `localhost`. It needs your Ubyss to have a public HTTPS address.

## How calls work

- The brief's fields become the tool's inputs, so give them clear names and help text
- The description of the workflow tells the client when to use it
- A call waits up to 50 seconds for the result
- When a task takes longer, the client gets its ID and reads the result later with `get_task`

If the workflow stops for an approval, the call gives back the ID and the task waits for a person.
