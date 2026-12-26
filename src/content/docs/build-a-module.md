---
title: "Build a module"
summary: "Connect something new with the SDK"
group: "Developers"
order: 705
look: hardhat
words: "sdk module plugin develop typescript manifest port dock conformance extend"
---

Try a [REST API connection](/docs/http-requests) or an [MCP server](/docs/apps-and-mcp#add-any-mcp-server) first. Write a module when you need something they can't do, such as your own agent or an unusual sign-in.

Modules are written in TypeScript or JavaScript with the SDK in the project, `@ubyss/module-sdk`. Work in a copy of the project for now, because the SDK isn't on npm.

## Ports

A module offers one or more ports. A port says what kind of thing it is.

| Port | You write |
| --- | --- |
| `model@1` | List the models, answer a prompt |
| `tool@1` | List the tools, call one |
| `agent@1` | List the skills, start a job, report progress |
| `workflow@1` | List the workflows, start one, report its status |
| `knowledge@1` | List the sources, search |

## A small example

This module has one tool that reads the weather from an API.

```ts
import { defineModule, httpError, requireString, statusForError } from "@ubyss/module-sdk";

export default defineModule({
  manifest: {
    id: "acme/weather",
    version: "1.0.0",
    name: "Acme weather",
    description: "Reads today's weather",
    ports: ["tool@1"],
    docks: ["built-in", "remote"],
    config: [
      { key: "baseUrl", label: "Address", type: "url", required: true },
      { key: "token", label: "API key", type: "secret", required: true },
    ],
    permissions: { egress: ["{config.baseUrl}"], secrets: ["token"] },
  },
  create(ctx) {
    const get = async (path: string, signal?: AbortSignal) => {
      const res = await ctx.fetch(new URL(path, requireString(ctx.config.baseUrl, "Address")), {
        headers: { authorization: `Bearer ${ctx.secrets.token}` },
        signal,
      });
      if (!res.ok) throw httpError(res.status, `The weather service answered ${res.status}`);
      return res.json();
    };
    return {
      ports: {
        tool: {
          listTools: async () => [
            {
              name: "today",
              description: "Today's weather in a city",
              inputSchema: { type: "object", properties: { city: { type: "string" } }, required: ["city"] },
              sensitive: false,
            },
          ],
          call: async (_name, args, call) => ({
            data: await get(`/today?city=${encodeURIComponent(String(args.city))}`, call.signal),
          }),
        },
      },
      async health(signal) {
        try {
          await get("/status", signal);
          return { status: "working", detail: "Connected" };
        } catch (err) {
          return statusForError(err);
        }
      },
    };
  },
});
```

## The manifest

- **config** becomes the connection's form. Field types are `string`, `url`, `secret`, `number`, `choices` and `select`
- **permissions.egress** lists every host the module may contact. `{config.baseUrl}` means the host typed into that field
- **permissions.secrets** lists the secrets it reads
- **docks** says where it can run

Always use `ctx.fetch`, because it enforces that list. Leave `sensitive` on for tools that change something, so Ubyss can warn people and ask first.

## Where a module runs

| Dock | Runs |
| --- | --- |
| Built-in | Inside the Ubyss server |
| Sidecar | As its own process beside the server |
| Remote | Anywhere, reached over HTTP |
| Bridge | On someone's computer, through the Local Bridge |

## Test it

The conformance kit checks a module against its ports.

```ts
import { runConformance } from "@ubyss/module-sdk/conformance";
import weather from "./index";

const report = await runConformance(weather, {
  config: { baseUrl: "https://weather.example.com" },
  secrets: { token: "test" },
  tool: "today",
  toolArgs: { city: "Pune" },
});
console.log(report.passed, report.checks);
```

`modules/sample-agent` in the project is a full example of an agent and a workflow engine.

## Install it

- Put it in the server's modules folder, set by `UBYSS_MODULES_DIR`, and restart
- Name its package or path in `UBYSS_MODULES`
- With `UBYSS_MODULE_UPLOADS=on`, an owner can upload the file in **Connections**. It then runs as its own process

> A built-in module runs with the server's own access. Install only code you have read or trust.
