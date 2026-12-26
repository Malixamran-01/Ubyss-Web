---
title: "Use the API"
summary: "Sign in, start a task and read the result"
group: "Developers"
order: 701
look: computer
words: "api rest http token bearer idempotency errors curl json realtime polling"
---

Everything the app does goes through one HTTP API, so scripts and other systems can do it too.

## Sign in

Make a token in **Settings**, **Access tokens**, and send it with every request.

```sh
curl https://ubyss.example.com/v1/me \
  -H "Authorization: Bearer cnc_…"
```

A token acts as you, limited to what you ticked when you made it.

| Permission | Lets a token |
| --- | --- |
| `workspace:read` | Read workspaces, tasks, files and spend |
| `workspace:edit` | Change workspaces, workflows, triggers and rules |
| `task:run` | Start, cancel and resume tasks |
| `approval:decide` | Approve work and answer questions. Off by default |
| `connection:read` | See connections and what they offer |
| `connection:manage` | Add and change connections |
| `member:manage` | Invite people and set roles |

## Start a task

1. Find the workspace, and the workflow's ID inside it

```sh
curl https://ubyss.example.com/v1/workspaces \
  -H "Authorization: Bearer $UBYSS_TOKEN"
```

```sh
curl https://ubyss.example.com/v1/workspaces/$WS \
  -H "Authorization: Bearer $UBYSS_TOKEN"
```

2. Start the task. In the API, a workflow is a *task type*

```sh
curl -X POST https://ubyss.example.com/v1/workspaces/$WS/tasks \
  -H "Authorization: Bearer $UBYSS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5d0c2f0e-7b1e-4c55-9a53-0b8f3c5f3f11" \
  -d '{"taskTypeId":"<id>","brief":{"topic":"Tides"}}'
```

3. Read it until it ends

```sh
curl https://ubyss.example.com/v1/tasks/$TASK \
  -H "Authorization: Bearer $UBYSS_TOKEN"
```

The status is `queued`, `running`, `waiting`, `succeeded`, `failed` or `cancelled`. Ask every few seconds, not more. A `waiting` task usually needs a person.

## The same in JavaScript

```js
const base = "https://ubyss.example.com";
const headers = { Authorization: `Bearer ${process.env.UBYSS_TOKEN}`, "Content-Type": "application/json" };

async function ubyss(path, options = {}) {
  const res = await fetch(base + path, { ...options, headers: { ...headers, ...options.headers } });
  const body = await res.json();
  if (!res.ok) throw new Error(`${body.title}: ${body.detail ?? ""}`);
  return body;
}

let task = await ubyss(`/v1/workspaces/${workspace}/tasks`, {
  method: "POST",
  headers: { "Idempotency-Key": crypto.randomUUID() },
  body: JSON.stringify({ taskTypeId, brief: { topic: "Tides" } }),
});

while (["queued", "running"].includes(task.status)) {
  await new Promise((done) => setTimeout(done, 3000));
  task = await ubyss(`/v1/tasks/${task.id}`);
}
console.log(task.status, task.output);
```

## Retry safely

Send an `Idempotency-Key` when you start a task. If the network drops and you send the same request again, you get the same task back. Using a key again with a different body answers `422`.

## Errors

Errors are JSON with a `title`, a `detail` in plain words and a `status`.

| Status | Meaning |
| --- | --- |
| 400, 422 | Something in the request is wrong. Read `detail` |
| 401 | The token is missing, wrong or has ended |
| 403 | The token or your role doesn't allow it |
| 404 | It doesn't exist, or you can't see it |
| 409 | It changed in the meantime, or is busy |
| 413 | A file is too large, or the workspace is full |
| 429 | Too many requests. Wait and try again |
| 502, 503 | Another service, or Ubyss, isn't ready |

## Common jobs

| To do this | Call |
| --- | --- |
| Estimate a task | `POST /v1/workspaces/:id/estimate` |
| Read every step, cost and decision | `GET /v1/tasks/:id/trace` |
| Carry on a failed task | `POST /v1/tasks/:id/resume` |
| See what waits on you | `GET /v1/inbox` |
| Approve or reject | `POST /v1/approvals/:id` |
| Upload a file for a brief | `POST /v1/workspaces/:id/files?name=photo.png` |
| Search earlier work | `GET /v1/search?q=tides` |

[Every route](/docs/api-reference) lists the rest.
