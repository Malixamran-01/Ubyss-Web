---
title: "Watch the server"
summary: "Health checks, metrics, alerts and logs"
group: "Host it yourself"
order: 807
look: detective
words: "monitoring prometheus metrics health log stream sentry syslog opentelemetry alerts"
---

## In the app

Owners can open **Settings**, **Operations** to see the last 24 hours: tasks done and failed, how long they took, tasks being held and anything wrong with workers or backups.

**Settings**, **Feedback** collects messages from your team and errors that Ubyss caught.

## Health addresses

| Address | Tells you |
| --- | --- |
| `/v1/live` | The process is running |
| `/v1/ready` | It can serve requests. It answers `503` when it can't |
| `/v1/health` | The database answers |

Point an outside uptime check at `/v1/ready`, so you hear about it when the whole server is down.

## Metrics

Set a random token, and Prometheus can read `/metrics` with it.

```ini
UBYSS_METRICS_TOKEN=<a long random value>
```

To run Prometheus beside Ubyss, with alerts ready-made:

```sh
docker compose -f compose.yaml -f compose.monitoring.yaml up -d --build
```

It opens on port 9090 of the server itself. Add `-f compose.alerting.yaml` and set `UBYSS_ALERT_WEBHOOK` to have alerts sent to you.

## Send logs somewhere else

In **Settings**, **Operations**, add a log stream to a webhook, syslog or Sentry. Choose what it carries: everything, the audit trail, task results or only failures.

Task entries hold the type, workspace, cost, time and error. They never hold a title, a brief or a result. If the receiver is down, the stream catches up later in order.

Webhook deliveries are signed the same way as [calls to an automation](/docs/n8n#check-that-a-call-came-from-ubyss).

## Traces

Set `UBYSS_OTLP_ENDPOINT` to send each finished task's trace to an OpenTelemetry collector.

## What to do about an alert

| Alert | Look at |
| --- | --- |
| Not reachable | Compare `/v1/live` with `/v1/ready`, then check the database |
| No worker | The worker containers and their logs |
| Queue is old | Whether workers are running, then the limits |
| Many errors | **Settings**, **Feedback**, and what you changed last |
| Backup missed | The `backup` container's log, then make one by hand |
