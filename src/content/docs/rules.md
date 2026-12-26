---
title: "Decide what is allowed"
summary: "Allow, ask first or never, for each tool"
group: "Connections"
order: 409
look: crown
words: "rule policy permission allow ask first never deny guard safety"
---

Rules say what a connection may do. Set them for the whole organisation, for one workspace, or for one tool of a connection.

| Rule | What happens |
| --- | --- |
| **Allow** | The call goes ahead |
| **Ask first** | Someone approves each call before it's made |
| **Never** | The call is refused, and so is a task whose workflow needs it |

## Set a rule

- For one workspace, open its **Settings** and find **What this workspace may use**
- For everyone, open **Connections**. The choices there are **Allowed**, **Ask a person first** and **Never used**
- For one tool, choose **Tool permissions** in the connection's menu

Actions that change something need a person the first time, even when the whole connection is allowed. Set that one tool to **Allow** to stop asking.

## Rules reach everything

Rules apply to steps, to the built-in agent's tools and to outside agents that use the task's key. A sub-task also follows the rules of the workspace that started it. Rules are checked before any money is held.

## Let a model answer "Ask first"

In the workspace's settings, **Who answers Ask first** can be a model role with criteria you write. For example:

```text
Allow lookups that only read. Reject anything that posts, deletes or spends money.
```

When the model isn't sure, a person is asked.

## Limits Ubyss always applies

These protect you from a workflow that runs away.

- One task can make up to 200 calls, and 10 for a single connection's node
- The same request made three times stops the task
- A trigger can't restart the task that set it off, and chains of triggers stop at 3
- A workspace holds automatic starts after 30 in 10 minutes, or when an hour's spend passes a quarter of its monthly budget
- A webhook that starts 60 tasks in an hour is stopped

Held events stay in the trigger's list, so you can look at them and start them yourself.
