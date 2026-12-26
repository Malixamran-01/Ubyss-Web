---
title: "Connect a model"
summary: "OpenAI, Claude, Gemini and others, by API key"
group: "Connections"
order: 402
look: headphones
words: "openai anthropic claude gemini openrouter groq key api model price free azure mistral"
---

## Add one with an API key

1. Make an API key in your provider's console
2. In Ubyss, open **Connections** and choose **Add a connection**
3. Search for the provider
4. Paste the key and save
5. In a workspace, open **Team** and choose the connection and model for each role

The test after saving tells you whether the key works. A key can be right and still have no credit, so check your balance there if calls are refused.

## Which connection to choose

| You have | Use |
| --- | --- |
| A Claude API key | Anthropic |
| A key for OpenAI, Gemini, Mistral, DeepSeek or another provider | Search for it by name |
| One key for many models | OpenRouter |
| Any other server with an OpenAI-style API | OpenAI-compatible, with its base URL |
| No key and no budget | One of the free options below |
| Your own computer's graphics card | [Local models](/docs/local-models), also from Ubyss Cloud |
| A Claude, ChatGPT or Copilot subscription | [Your own plan](/docs/your-own-plan) |

## Start for free

Choose **Free** in the catalogue. Groq and OpenRouter have free models with daily limits, and Alibaba Model Studio has a trial. You still need an account and a key there, and each provider sets its own limits and data rules.

The **Mock model** needs nothing and writes sample text. Use it for testing.

## Prices

Ubyss gets model prices from the connection, then from a price list it refreshes every day. If a model isn't in either, type its prices into the connection. Prices decide the estimates and what is held against your budgets.

Your provider's bill is the final word. Check it against [Insights](/docs/insights) now and then.

## Try a second model safely

1. Keep the workflow as it is
2. Change one role to the new model
3. [Run an evaluation](/docs/evaluations) and compare the scores and the cost
