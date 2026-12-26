---
title: "Limits"
summary: "Sizes, times and counts in one place"
group: "Help"
order: 902
look: bowler
words: "limits maximum size timeout quota numbers"
---

These are the limits built into Ubyss. Ubyss Cloud also has [limits for each plan](/docs/cloud-plans), and your providers have their own.

## Tasks

| What | Limit |
| --- | --- |
| Calls in one task | 200, and 10 for one connection's node |
| Sub-tasks | 100 for a task, 5 levels deep |
| Rounds in a loop | 20, with 3 as the default |
| Items in *Each item* | 100, with up to 10 side by side |
| The same request | Stops the third time |
| Files a step can read | 20 files, 30 MB |
| A model on a connected computer | 30 minutes for one answer |
| An outside agent or automation | 1 hour by default, up to 7 days |
| A question to someone outside | 72 hours by default, up to 30 days |
| A Wait step | Up to a year |

## Files

| What | Limit |
| --- | --- |
| One file | 50 MB |
| A workspace | 200 MB by default, from 1 MB to 1 TB |
| Images in one step | 50 |
| An image's longest side | 8,000 pixels |
| Video and sound going into a step | 200 MB |
| Open public links | 1,000 |

## Code and data

| What | Limit |
| --- | --- |
| Code running time | 2 seconds by default, up to 10 |
| Code memory | 8 to 256 MB |
| Workspace store | 500 records of 8 KB |
| Variables | 200 for a workspace, 200 for the organisation |
| Pages in an HTTP request | 50 |

## Triggers

| What | Limit |
| --- | --- |
| Schedules | At least 5 minutes apart |
| A webhook that waits for the result | 15 seconds |
| A file sent to a webhook | 256 KB |
| Automatic starts in a workspace | Held after 30 in 10 minutes |
| Tasks from one webhook | 60 an hour |
| Triggers setting off triggers | 3 in a row |

## Accounts

| What | Limit |
| --- | --- |
| Password | At least 10 characters |
| Invite link | 7 days, once |
| Reset link | 30 minutes by email, a day from an owner |
| Phone pairing code | 10 minutes, once |
| Dictation | 2 minutes at a time |
| A call through MCP | Waits 50 seconds, then gives the task's ID |
