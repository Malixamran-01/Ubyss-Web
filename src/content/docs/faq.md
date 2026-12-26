---
title: "Questions people ask"
summary: "Short answers"
group: "Help"
order: 903
look: cat
words: "faq question open source price privacy data telemetry compare"
---

## About Ubyss

### Is it free?

Running your own Ubyss needs permission for now, and prices for the hosted plans aren't set. You always pay your model providers directly. See [Pricing](/pricing).

### Do I need to write code?

No. You can build workflows by adding steps, or by describing what you want. Code steps are there if you like them.

### How is it different from an automation tool?

Automation tools move data between apps. Ubyss is made for work that models and agents do: it holds money before each call, stops for approvals, keeps every step and lets you carry on after a failure. It can also [run your n8n workflows](/docs/n8n).

## Data

### Where is my data?

In your own database, on the machine where you run Ubyss. What you put in a prompt goes to the model provider you chose for that step. With [local models](/docs/local-models), it doesn't leave your machine.

### Can other people in my organisation see my tasks?

Yes, if they can see the workspace. Make the workspace **private** to limit it to the people you add.

### Can I take my work with me?

Yes. Export a workspace or one workflow as a file, or [keep them in Git](/docs/git).

## Models and cost

### Which models can I use?

OpenAI, Claude, Gemini and many others by API key, anything with an OpenAI-style API, and models on your own computer.

### Can I use my ChatGPT or Claude subscription?

Yes, for tasks you start yourself. [Here's how](/docs/your-own-plan).

### Can it spend more than my budget?

It refuses a call when its likely cost doesn't fit. A single answer can still cost a little more than expected, and calls with no known price can't be counted. Set a limit at your provider as well.

## Running it

### Can I use it on my phone?

Yes, in the phone's browser. There is also an [early phone app](/docs/phone-and-desktop).

### Does it work without the internet?

With local models and connections on your own network, yes. Installing, updating and downloading models need the internet.

### Can I run it on Windows?

Yes, with Docker Desktop, or with Node.
