---
title: "Start with a webhook"
summary: "Give a workflow its own web address"
group: "Start tasks"
order: 503
look: lightning
words: "webhook http post address token secret jwt basic respond curl cors"
---

A webhook trigger gives a workflow its own address. Any system that can make a web request can start it.

## Make one

1. In the workspace's **Settings**, add a trigger and choose **Its own address**
2. Choose the method and, if you want, a path such as `orders/:id`
3. Choose how callers prove who they are
4. Fill the brief from what arrives
5. Save and copy the address

Editors can see the address again with **Show address** in the trigger's menu.

## Call it

```sh
curl -X POST "<the trigger's address>" \
  -H "Content-Type: application/json" \
  -d '{"customer":"Ada","message":"Where is my order?"}'
```

In the brief, `{{payload.message}}` then holds *Where is my order?*

## Authentication

| Choice | What the caller sends |
| --- | --- |
| Secret address | Nothing more. Anyone with the address can start tasks |
| Basic | The username `ubyss` and the secret as the password |
| Header | The secret in `X-Ubyss-Key` |
| JWT | A token signed with HS256 that has an expiry |

Use one of the last three for anything that matters. Addresses end up in logs and browser histories.

If a web page calls the address, enter that site under **Allowed origin**.

## Choose the reply

| Reply | The caller gets |
| --- | --- |
| Immediately | A note that it arrived, and what became of it |
| When finished | The task's result |
| At a Respond step | Exactly what your **Respond** step says |

The last two wait up to 15 seconds. After that the caller gets a `202` receipt and the task carries on, so use *Immediately* for longer work.

### The immediate reply

```json
{ "accepted": true, "eventId": "…", "duplicate": false, "outcome": "started" }
```

The outcome is `started`, `held`, `skipped`, `filtered` or `pending`. If a task couldn't start, the answer is `503` and the sender may try again.

### The Respond step

Set the status, the headers and the body. It can also return a file that an earlier step made.

## Retries from the sender

Send an ID with each event in `Idempotency-Key` or `Webhook-Id`. If the same ID arrives twice, the second one starts nothing. GitHub's delivery ID is understood too.

## Send a file

A webhook takes an image, sound, video or PDF of up to 256 KB as its body. Read it with `{{payload.file}}`. For larger files, send a link.
