---
title: "Measure quality"
summary: "Score a workflow against examples"
group: "Build workflows"
order: 314
look: detective
words: "evals evaluation dataset score judge compare regression rating"
---

An evaluation runs your workflow on a set of examples and scores each answer. Use one before you change a prompt or move to a cheaper model.

## Make a dataset

1. Open the workflow in the editor and choose **Evaluations**
2. Name the dataset
3. Add rows. Each has a brief and what a good answer holds
4. Choose how answers are scored

| Score by | Passes when |
| --- | --- |
| Equals | The answer is exactly what you expect |
| Contains | The answer includes it |
| Pattern | The answer matches a regular expression |
| JSON field | One field of the answer is what you expect |
| Judge | A model grades the answer from 1 to 5 against what you describe |

## Run it

Run the dataset against the published version, then against your draft, and compare.

Each row is a real task and costs what that task costs. A judge's calls are paid too. When a row reaches an approval, it's scored on what the approval shows and then stopped, so nothing is sent and nobody is asked.

## Rate real results

You can also rate a finished text step in any task. Choose **Rate this output** and score how well it met the request from 0 to 100. If your workspace uses the [budget planner](/docs/budgets#plan-a-budget-beta), ratings guide which models it suggests.
