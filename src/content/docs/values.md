---
title: "Use values in steps"
summary: "Read the brief, earlier results, dates and variables"
group: "Build workflows"
order: 305
look: computer
words: "template variable expression filter date json path braces input output"
---

Anywhere a step takes text, you can put a value in double braces.

## What you can read

| Write | To get |
| --- | --- |
| `{{input.topic}}` | A field of the brief |
| `{{steps.draft.output}}` | What a step produced |
| `{{steps.draft.output.title}}` | One field of a JSON result |
| `{{steps.draft.files}}` | Links to a step's files, for other steps |
| `{{steps.draft.links}}` | Public links to those files, for outside services |
| `{{vars.brand}}` | A variable |
| `{{today}}` | The date the step runs, in UTC |
| `{{now}}` | The exact moment the step runs |
| `{{loop.index}}`, `{{loop.previous}}`, `{{loop.item}}` | The round, the last result and the current item |

A step can only read steps that run before it. Saving tells you when a name is wrong.

Models don't know today's date. Give them `{{today}}` whenever a prompt says *recent* or *this week*.

## Read part of a JSON result

```text
{{steps.plan.output.reel.voiceover}}
{{steps.plan.output.items[0].title}}
{{steps.plan.output.items[-1]}}
{{steps.plan.output.items.length}}
```

A missing field gives nothing. An object is written as JSON.

## Change a value with filters

Put a filter after a bar. Several run from left to right.

```text
{{now | tz:"Europe/London" | date:"EEE d MMM HH:mm"}}
```

| Filter | What it does |
| --- | --- |
| `tz:"Area/City"` | Shows the time in a time zone |
| `date:"d MMMM yyyy"` | Formats a date |
| `addDays:3`, `addHours:-2`, `addMinutes:30` | Moves a date or time |
| `nextWeekday:"tue,thu"` | Gives the next of those days |
| `default:"none"` | Fills in for an empty value |
| `json` | Writes the value as JSON |
| `join:", "` | Turns a list into text |
| `split:","` | Turns text into a list |
| `count`, `first`, `last` | Counts a list or takes one end |
| `upper`, `lower`, `trim`, `slug` | Changes text |
| `truncate:80` | Cuts text to a length |
| `round:2` | Rounds a number |

## Keep repeated values in variables

A brand name or tone that several steps use belongs in a variable. Add them in **Settings**, **Variables** for the whole organisation, or in a workspace's settings for that workspace only. When both have the same name, the workspace's wins.

| Type | Read as |
| --- | --- |
| Text | What you typed |
| Number | A number |
| Yes or no | True or false |
| List, one item a line | A list, such as `{{vars.products[0]}}` |
| JSON | An object, such as `{{vars.brand.tone}}` |

Add the variable before you use it. Saving a workflow refuses names that don't exist.

A variable saved as a secret is encrypted and can't be read by a prompt or by code. Keep keys in [connections](/docs/connections) instead.
