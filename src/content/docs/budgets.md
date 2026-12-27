---
title: "Budgets and costs"
summary: "Limits, prices and planning"
group: "Costs and team"
order: 601
look: sunrise
words: "currency exchange rate rupee euro yen pound dollar budget cost limit money price spend planner estimate unpriced"
---

Each workspace has two limits: the most one task may spend, and the most the workspace may spend in a month. Set them on its **Team** tab.

## How limits work

1. Before a step that costs money runs, Ubyss holds its likely cost
2. If the hold doesn't fit, the step doesn't run
3. Afterwards the hold is replaced by the real cost

So a limit stops the next call instead of telling you about it later. A long answer can still cost a little more than its hold.

| When | What happens |
| --- | --- |
| The task's limit can't cover a step | The step fails. An *On failure* path can handle it |
| The month's limit is reached | New tasks are refused, with the reason |
| The month can't cover a new task and those already running | The new task is refused |

Editors can lower a budget. Only an owner can raise it. Every change is in the audit trail.

## Where a cost comes from

| Source | Meaning |
| --- | --- |
| Metered | Worked out from the tokens used and the model's price |
| Reported | The service said what it cost |
| Reconciled | Corrected later to match the provider's figure |
| Estimated | The service gave no exact usage |
| No price | Nobody knows. It isn't counted |

## Calls with no price

Some tools and agents don't say what they cost. Ubyss shows **no price** instead of pretending they were free, and budgets can't count them.

- Set the price on the step when you know it
- Set it to 0 when the call really is free
- [For APIs billed by the second or by model](/docs/http-requests#give-paid-calls-a-price), set a price for each unit

## Local models and plans

Models on your own machine and calls on [your own plan](/docs/your-own-plan) count as free. A plan still has its own usage limits.

## Limit one connection

A connection can have its own **Monthly limit**, which counts every workspace together.

## Your currency

Costs show in US dollars until you choose another currency in **Settings**, **Currency**.

- An owner sets the organisation's default. Anyone can pick a different one for themselves
- Each month uses one exchange rate, the last one the European Central Bank published before the month began. So last month's figures never change
- For a currency the bank doesn't list, or a server with no internet, an owner enters the rate
- A budget keeps the amount you typed. Ubyss works out its limit in US dollars again when the rate changes
- The API and exports stay in US dollars

## Plan a budget (beta)

In a workspace's settings, turn on **Cost-aware planner**. Under a new task you can then choose **Budget** and enter an amount. Ubyss suggests a cheaper model or less effort for some steps and shows what changes.

- **Keep default** leaves a step alone
- It says so when even the cheapest plan doesn't fit
- A cheaper model may be from another provider, which then sees that step's text

The planner learns from earlier runs and from your ratings. Its figures are estimates and can't promise quality.

## Spend less

- Use a small model for sorting and checks, and a strong one for the final writing
- Use **Code** and **Text** steps where no judgement is needed
- Set a maximum length for answers
- Pin earlier steps while testing
- Compare models with an [evaluation](/docs/evaluations) before you switch
