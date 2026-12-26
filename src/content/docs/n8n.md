---
title: "Run n8n and other automations"
summary: "Use the automations you already have"
group: "Connections"
order: 408
look: crab
words: "n8n make zapier webhook automation workflow engine callback signature"
---

Your existing automations can be steps in a Ubyss workflow. They keep running where they are.

## Connect n8n

1. In n8n, make an API key
2. In Ubyss, add an **n8n** connection with n8n's address and the key
3. Fill a **workflow** role with it and choose a workflow
4. Add an **Automation** step

Published n8n workflows that start from a webhook appear in the list. If one is missing, publish it in n8n and check its first node.

When both run in Docker on the same computer, use `http://host.docker.internal:5678` as the address.

## Connect anything with a webhook

Add a **Webhook workflow** connection and paste the address. Choose how the automation answers:

| Mode | How it works |
| --- | --- |
| `wait` | Its reply is the result |
| `callback` | It replies at once, then posts the result to the `callbackUrl` it was sent |

It receives JSON like this:

```json
{
  "input": { "customer": "Ada" },
  "runId": "…",
  "stepId": "…",
  "callbackUrl": "https://ubyss.example.com/v1/hooks/runs/…"
}
```

### Check that a call came from Ubyss

Set a signing secret on the connection. Each request then has two headers:

- `X-Ubyss-Timestamp`, in seconds
- `X-Ubyss-Signature`, which is `sha256=` and the HMAC-SHA256 of the timestamp, a full stop and the raw body

```js
import { createHmac, timingSafeEqual } from "node:crypto";

function fromUbyss(headers, rawBody, secret) {
  const time = headers["x-ubyss-timestamp"];
  const expected = "sha256=" + createHmac("sha256", secret).update(`${time}.${rawBody}`).digest("hex");
  const given = headers["x-ubyss-signature"] ?? "";
  const recent = Math.abs(Date.now() / 1000 - Number(time)) < 300;
  return recent && given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}
```

## Start Ubyss from n8n

Add a [webhook trigger](/docs/webhooks) in Ubyss and call it from an HTTP Request node.

## Repeating is up to you

An Automation step isn't retried by default, because it may already have done part of its work. Turn retries on only if running it twice does no harm.
