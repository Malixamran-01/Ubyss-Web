---
title: "Handle more work"
summary: "More workers and more servers"
group: "Host it yourself"
order: 806
look: dino
words: "scale worker replica queue load balancer concurrency performance high availability"
---

One container does everything and is enough for most teams. Add more when tasks wait in line although nothing limits them, or when the app feels slow under load.

## First, check the limits

In **Settings**, **Operations**, look at **Tasks running at once**. A workflow can have its own limit too. Raise those before you add machines.

## Separate the app from the work

```sh
docker compose -f compose.yaml -f compose.scale.yaml up -d
```

This starts two API processes behind a load balancer and two workers that run tasks. They share the same database. Add `-f compose.hosted.yaml` for HTTPS.

Add workers:

```sh
docker compose -f compose.yaml -f compose.scale.yaml up -d --scale worker=4
```

Or set the numbers in `.env`:

```ini
UBYSS_API_REPLICAS=2
UBYSS_WORKERS=4
UBYSS_WORKER_CONCURRENCY=8
```

`UBYSS_WORKER_CONCURRENCY` is how many tasks one worker moves forward at once.

## How it holds together

- Workers take tasks from a queue in Postgres, so you don't need another service
- One worker at a time runs schedules and other background jobs. If it stops, another takes over within 30 seconds
- A task waiting for a person doesn't take up a place

Postgres is still a single point of failure. Use a managed or replicated Postgres if you can't accept that, with its address in `UBYSS_DATABASE_URL`.
