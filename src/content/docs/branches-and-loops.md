---
title: "Branches, joins and loops"
summary: "Take different paths, handle failures and repeat"
group: "Build workflows"
order: 304
look: crab
words: "if switch router merge loop condition error failure otherwise branch"
---

A connector says what runs after what. Click its label to change when it's taken.

## Connectors

| Connector | Taken when |
| --- | --- |
| Always | The step before it finishes |
| Only if | Your rules match the step's output |
| Otherwise | None of the step's *Only if* connectors match |
| On failure | The step fails after its retries. The task carries on |

A connector can also carry an instruction for the next step, such as *use only the figures*.

## Write rules

A rule looks at the whole output, or at one field of a JSON output such as `score` or `items[0].name`.

- Text: contains, does not contain, is, is not, starts with, ends with
- Empty: is empty, is not empty
- Numbers: more than, at least, less than, at most
- Yes and no: is yes, is no

Numbers are found inside text too, so *Score: 8/10* is more than 7. Combine up to 10 rules, and choose whether every rule must match or any one. Paste an example under **Try it on sample text** to check them.

## If / Switch or AI router?

Use **If / Switch** when a rule can decide, such as an amount above 100. It costs nothing. With one case it's an If, and with more it's a Switch. It can take the first match or every match.

Use an **AI router** when someone has to read and judge, such as whether a message is a complaint. Name each category and describe what belongs in it. An answer that fits none goes to **Other**. A small, cheap model is usually enough.

## Bring paths back together

When several connectors arrive at a step, choose what it waits for:

- For each to be decided, then run if at least one was taken. This is the default
- For all of them to be taken
- For the first one only

A **Merge** step also combines the results:

| Merge | Gives |
| --- | --- |
| First | The path that ran |
| Join | Every input as text, with a separator |
| JSON | Every input, by step |
| By key | Lists joined on a shared field, such as `sku` |
| By position | Lists joined item by item |

## Handle a failure

Drag from the red dot under a step to another step. That path runs only if the step fails. Common uses are a second model, a message to the team, or a **Stop** step with a clear reason.

To catch failures of whole tasks, add a trigger for **Something happens in Ubyss**. [How to do that](/docs/app-events#when-something-happens-in-ubyss)

## Repeat until it's good

A loop sends the work back to an earlier step.

1. Drag from the dot on top of a step back to an earlier one
2. Say when to stop, for example when `verdict` is `pass`
3. Set the most rounds, from 1 to 20. The default is 3
4. Choose what happens at the limit: carry on with the last round, or fail

Inside a loop, `{{loop.index}}` is the round and `{{loop.previous}}` is what the last round ended with. You can also set a pause between rounds, which is useful when you're checking whether an outside job is ready.

A round that ends exactly like the one before stops the loop early. Every round counts towards the budget.

To run something once for each item of a list, use [sub-workflows](/docs/sub-workflows).
