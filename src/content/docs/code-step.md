---
title: "Calculate with code"
summary: "Sort, filter, pick and reshape without a model"
group: "Build workflows"
order: 306
look: computer
words: "javascript code function helper weighted random csv"
---

A **Code** step runs a little JavaScript. It costs nothing and gives an exact answer, so use it instead of a model for sums, sorting, dates, random picks and reshaping data.

## A first example

The code is the inside of a function. Whatever you `return` is the step's output.

```js
const left = input.products.split("\n").filter(Boolean);
return {
  format: pick({ reel: 40, carousel: 35, photo: 25 }),
  product: shuffle(left)[0],
};
```

A later step reads `{{steps.choose.output.format}}`.

## What code can read

| Name | What it holds |
| --- | --- |
| `input` | The brief |
| `steps.<key>.output` | A step's result, already read as JSON when it is JSON |
| `steps.<key>.text` | The same result as text |
| `steps.<key>.files` | A list of file links |
| `vars` | Your variables, without the secret ones |
| `loop` | The round, the last result and the item |
| `now`, `today` | When the step started |

## Helpers

| Helper | What it does |
| --- | --- |
| `pick({ a: 40, b: 60 })` | Chooses at random by weight |
| `shuffle(list)` | Mixes a list |
| `sortBy(list, "price", "desc")` | Sorts by a field |
| `uniqueBy(list, "id")` | Removes repeats |
| `groupBy(list, key)`, `countBy(list, key)` | Groups or counts |
| `sum(list, key)`, `average(list, key)` | Adds up or averages |
| `chunk(list, 10)` | Splits into batches |
| `mergeByKey(left, right, "sku", "left")` | Joins two lists on a field |
| `zip(a, b)` | Joins two lists item by item |
| `compare(before, after, "id")` | Finds what was added, removed, changed or stayed the same |

The editor has ready-made starting points for these. **Try it** runs your code on sample data in the same sandbox tasks use, and saves nothing.

## Limits

- Code can't reach the network, files or other programs. Use an [HTTP request](/docs/http-requests) for that
- It stops after 2 seconds unless you allow more, up to 10
- It can use 8 to 256 MB of memory
- `console.log` lines are kept with the step in the task

An error fails the step and names the line. Random choices are kept with the task, so you can see and replay what was picked.
