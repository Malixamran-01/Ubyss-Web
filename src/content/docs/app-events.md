---
title: "Start from an app"
summary: "GitHub, Gmail, Sheets, Drive, Postgres and feeds"
group: "Start tasks"
order: 505
look: cat
words: "event github gmail sheets drive postgres rss feed trigger failure"
---

## What you can listen to

| App | Starts a task when |
| --- | --- |
| GitHub | An issue, comment, pull request, release or workflow run changes |
| Gmail | New mail arrives |
| Google Sheets | A row is added |
| Google Drive | A file is added or changed |
| Postgres | A row is added to a table |
| Telegram | A message arrives or a button is pressed |
| Feeds | An RSS, Atom or JSON feed has a new item |
| Signed webhook | A service that signs its webhooks sends one |

Gmail, Sheets, Drive, Postgres and feeds are checked every minute. A new trigger starts from now and doesn't go through what was already there.

## Add one

1. [Connect the app](/docs/apps-and-mcp) first
2. Add a trigger and choose **Something happens in another app**
3. Pick the connection and the events
4. Add conditions if you only want some of them
5. Fill the brief from the event
6. Choose **Try it without starting a task**

For GitHub, copy the address Ubyss shows into the repository's webhook settings, with its secret.

## Examples of briefs

```text
{{event.data.issue.title}}
```

```text
{{event.data.fields.Email}}
```

The first is a GitHub issue's title. The second is the *Email* column of a new row in Google Sheets.

## When something happens in Ubyss

Choose **Something happens in Ubyss** to react to Ubyss itself.

| Event | Useful for |
| --- | --- |
| A task fails | Telling the team, or opening a ticket |
| A workflow is published | Keeping a change log |
| Ubyss starts | Checks after a restart |

For a failed task, the brief can use `{{event.data.task.title}}`, `{{event.data.step}}` and `{{event.data.error}}`. If the workflow that handles failures fails itself, it doesn't start again.
