---
title: Offer a workflow as a tool
summary: Let other AI apps call it over MCP
group: Build
order: 7
look: dino
words: mcp claude code codex agent tool http bearer
---

Any app that speaks MCP can call a workflow you offer. It sees the workflow as one tool, and the task it starts follows your rules and budget.

1. Open the workflow and turn on **Offer as an MCP tool**
2. Create a token in **Settings**, **Access tokens**
3. Add this address to the other app, with your own address and workspace ID

```text
https://ubyss.example.com/v1/mcp/<workspace>
```

The transport is Streamable HTTP. Send the token with each request.

```text
Authorization: Bearer <token>
```

The person who made the token needs permission to start tasks in that workspace.
