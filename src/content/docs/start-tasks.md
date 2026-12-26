---
title: "Start work automatically"
summary: "Choose and add a trigger"
group: "Start tasks"
order: 501
look: lightning
words: "trigger automatic schedule webhook event form chat start brief payload"
---

A trigger starts a task without anyone pressing a button. It always runs the published version of a workflow.

## Which one do I need?

| You want to start work | Use |
| --- | --- |
| At a set time | [A schedule](/docs/schedules) |
| When another system calls | [Its own address](/docs/webhooks) |
| When someone fills in a form | [A form](/docs/forms-and-chat#make-a-form) |
| From a chat on your website | [A chat](/docs/forms-and-chat#make-a-chat) |
| When something happens in another app | [An app event](/docs/app-events) |
| When a task fails, or a workflow is published | [Something happens in Ubyss](/docs/app-events#when-something-happens-in-ubyss) |
| From Slack, Telegram or email | [A channel](/docs/slack-telegram-email) |

## Add a trigger

1. Open the workspace's **Settings** and find **Triggers**
2. Add one and choose its kind
3. Pick the workflow it starts
4. Fill in the brief, using values from what set it off
5. Save

You need the Editor role, because a trigger runs as the person who made it, with their permissions. If that person leaves, make the trigger again.

## Fill the brief

| Write | To get |
| --- | --- |
| `{{payload.name}}` | A field of the data that arrived |
| `{{payload.params.id}}` | Part of a webhook's path |
| `{{event.data.title}}` | A field of an app event |
| `{{event.actor.name}}` | Who caused the event |
| `{{date}}`, `{{time}}` | When it was set off |

## Start only when it matters

Conditions decide which events start a task, such as *label is bug*. You can also:

- Handle one task at a time for each thing, such as each issue
- Leave out events caused by bots, which is how it starts
- Hold near-identical repeats
- Set the most tasks an hour

## See what arrived

Choose **Show events** in the trigger's menu.

| Result | Meaning |
| --- | --- |
| Started a task | Open the task from here |
| Filtered out | It didn't meet your conditions |
| Skipped | A task for the same thing was still running, or it was a repeat |
| Held | A limit stopped it. You can start it yourself |
| Did not start | Something is wrong. The reason is beside it |

You can start a task again from any past event. For app events, **Try it without starting a task** shows whether your conditions match and what the brief would hold.
