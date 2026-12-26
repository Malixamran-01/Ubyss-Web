---
title: "Run one workflow from another"
summary: "Reuse work, or repeat it for each item"
group: "Build workflows"
order: 307
look: dino
words: "sub-task nested each list parallel workspace reuse"
---

A **Run a workspace** step starts another workflow as a sub-task and uses its result. Use it to reuse work, hand a job to another team's workspace, or do the same thing for every item in a list.

## Add one

1. Add a **Run a workspace** step
2. Choose the workspace, then the workflow
3. Fill in its brief with values from this task
4. Choose how many times it runs

| Runs | What it does | Limit |
| --- | --- | --- |
| Once | Runs one sub-task | |
| Times | Runs a fixed number of times | 50 |
| Each item | Runs once for each item of a list | 100 |
| Until | Runs again until the output contains some text | 20 |

**Each item** takes a JSON list or one item on each line. Up to 10 can run side by side. In the sub-task's brief, `{{loop.item}}` is the current item and `{{loop.item.name}}` is one of its fields.

**Run up to** stops the sub-task after a step you choose, and uses that step's output.

## What carries over

- A sub-task gets a share of what is left of the task's budget
- Every rule of the first workspace still applies. Handing work on never gives it more freedom
- Cancelling the task cancels everything under it
- One trace covers the whole tree

Sub-tasks can go 5 levels deep, and one task can start up to 100.

## Don't wait for the result

Turn off waiting to start sub-tasks and carry on. The step returns their task IDs. Each one then finishes in its own time.
