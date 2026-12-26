---
title: "Wait, and remember between tasks"
summary: "Pause for time or a call, and keep records"
group: "Build workflows"
order: 312
look: moon
words: "wait delay pause store state remember sleep callback memory table"
---

## Pause a task

A **Wait** step parks the task. Nothing runs and nothing is spent while it waits.

| Wait for | How it ends |
| --- | --- |
| A length of time | After the seconds you set, up to a year |
| A date and time | At that time, in the time zone you choose |
| A webhook | When another system calls back |

### Let another system wake it

A webhook wait ends when something calls this address with an access token that may run tasks:

```sh
curl -X POST https://ubyss.example.com/v1/tasks/<task>/waits/<step> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"status":"ready"}'
```

The task shows both IDs while it waits. The JSON you send becomes the step's output. Calling twice does no harm.

## Remember something for next time

A **Workspace store** step keeps small records that later tasks can read, such as the last item handled or what was posted yesterday.

| Operation | What it does |
| --- | --- |
| Set | Saves a value under a key |
| Get | Reads it back |
| List | Reads the whole table |
| Delete | Removes it |

A workspace holds up to 500 records of 8 KB each. You can see and edit them in the workspace's **Settings**, **Workspace store**.

Code can read a table too. Choose it under **Store table** in a Code step, then read `store["last-order"]`.

> Never put passwords or keys in the store. Workflows can read everything in it.
