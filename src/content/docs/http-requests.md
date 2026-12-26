---
title: "Call any web API"
summary: "Requests, pages, files and prices"
group: "Build workflows"
order: 310
look: lightning
words: "http rest api request get post json header pagination openapi price"
---

An **HTTP request** step calls an API through a **REST API** connection. The connection holds the address and the key, so the workflow never contains a secret.

## 1. Connect the API

1. In **Connections**, add a **REST API** connection
2. Pick the service if it's listed, such as GitHub, Notion, Stripe or HubSpot. This fills in the address and sign-in. Otherwise choose **Any API**
3. Set the base URL, such as `https://api.example.com/v1`
4. Choose how requests are signed

| Signing | Use it when the API wants |
| --- | --- |
| Bearer key | `Authorization: Bearer <key>` |
| Key in a header | A header such as `X-API-Key` |
| Username and key | Basic sign-in |
| Key in the address | A query parameter |
| Sign in (OAuth 2) | You to sign in and allow access |
| None | Nothing |

If the API has an OpenAPI description, add its address. Each operation then becomes a tool with its own fields.

## 2. Add the step

| Setting | What to enter |
| --- | --- |
| Method | GET, POST, PUT, PATCH or DELETE |
| Path | The part after the base URL, such as `/orders/{{input.id}}` |
| Query parameters | A JSON object |
| Body | JSON, sent as JSON or as a form |
| Response | JSON, text or a file |

A file response is saved with the task, and later steps can use it.

## Read several pages

Set **Pages** above 1 to read up to 50 pages. Ubyss counts up from page 1 in the parameter you name, and joins the results. To send many items, **Items per batch** splits a JSON list into several requests. A pause between requests keeps you under the service's limits.

## Give paid calls a price

Most APIs don't say what a call cost. Without a price, Ubyss records the cost as unknown and your budgets can't stop it.

- For a flat fee, set the price of the call on the step
- When the cost depends on the brief, set a price for each unit, such as each second of video. You can set another rate for each model
- When you check in a loop whether a job is ready, set those checks to 0

## Wait for a slow job

1. A request starts the job and returns its ID
2. A second request reads the job's status, with `/jobs/{{steps.submit.output.id}}`
3. A loop on that second step goes back to itself until `status` is `done`, with a pause of 30 seconds or so
