---
title: "Run on a schedule"
summary: "Every day, every hour or a cron pattern"
group: "Start tasks"
order: 502
look: moon
words: "schedule cron daily weekly hourly time zone recurring"
---

## Add one

1. In the workspace's **Settings**, add a trigger and choose **A schedule**
2. Choose how it repeats
3. Set the time zone
4. Fill in the brief. `{{date}}` is the day it runs

| Choice | Example |
| --- | --- |
| At a time of day | 09:00 on Monday, Wednesday and Friday |
| Every so often | Every 60 minutes |
| Cron | `0 9 * * 1-5` for weekdays at 9 |

The quickest way is from a task that went well: choose **Repeat on a schedule** in its menu.

## Cron patterns

A pattern has five fields: minute, hour, day of the month, month and day of the week.

| Pattern | When |
| --- | --- |
| `*/15 * * * *` | Every 15 minutes |
| `0 8 * * *` | Every day at 08:00 |
| `30 17 * * 5` | Fridays at 17:30 |
| `0 9 1 * *` | The first of each month at 09:00 |

Runs must be at least 5 minutes apart.

## Good to know

- If the last task from a schedule is still active, that run is skipped
- Clock changes follow the time zone you chose
- The server must be running at that time. A server on your own computer misses runs while the computer sleeps
- Approvals in scheduled tasks go to everyone who may approve, because nobody started the task
