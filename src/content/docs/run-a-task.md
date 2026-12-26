---
title: "Run and follow a task"
summary: "Start it, watch it, resume it or repeat it"
group: "Use Ubyss"
order: 202
look: tennis
words: "start run cancel resume retry brief estimate schedule dictation status failed"
---

## Start a task

1. Open a workspace and stay on the **Tasks** tab
2. Choose the workflow beside the box, if there is more than one
3. Type the first field of the brief
4. Open the details beside the workflow for the other fields. Empty ones use the workflow's defaults
5. Read the estimate, then press **Start task**

The estimate uses earlier runs when there are any, and the prices of your connections when there are none. If it says some calls have no price, those calls are recorded as unknown, not as free. [Set a price](/docs/budgets#calls-with-no-price) so budgets can count them.

Some tools offer settings for a single task, such as which model an image service uses. Changing one there leaves the workflow as it was.

## Follow it

| Status | What it means |
| --- | --- |
| Queued | Waiting for a free place. It starts by itself |
| Running | A step is at work |
| Waiting | It waits for a person, an outside agent or a set time |
| Succeeded | Every step it needed is done |
| Failed | A step failed and nothing handled it |
| Cancelled | Someone stopped it, or an approval was rejected |

Open a task to see four tabs:

- **Steps** shows each step's output, cost and any error, and the button you need when it waits on you
- **Files** holds what the steps made
- **Actions** lists the calls it made to other systems
- **Context** shows the brief, who or what started it, the models used and the trace id

**Task map** draws the same task on the workflow's canvas, with costs as they come in.

## When it fails

The error is written in plain words, with what to try. Fix the cause, then choose **Resume where it stopped** from the task's menu.

Resuming keeps every finished step, and you don't pay for those again. The step that failed runs again, and so does everything after it. If you changed the workflow in the meantime, the task uses your changes.

> **Check first:** a step that hands work to an outside agent or workflow may repeat what it did there.

Choose **Debug in editor** to open the workflow with this task's data beside each step.

## Stop it

**Cancel task** stops the task and everything it started. Money held for steps that hadn't run is released.

## Run it again

- **Run again with the same brief** starts a new task at once
- **Repeat on a schedule** makes a schedule from this task, such as every weekday at 9

## Speak instead of typing

Use the microphone in briefs, answers and change requests. Press it, speak for up to two minutes, then press the check mark. You can edit the text before sending it.

An owner can download on-device speech in **Settings**, **Dictation**. Your browser then turns speech into text and nothing leaves your computer. You can also connect OpenAI, ElevenLabs, Deepgram or Sarvam with your own key. The microphone needs `localhost` or an HTTPS address.
