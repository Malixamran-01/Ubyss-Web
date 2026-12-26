---
title: "Every kind of step"
summary: "What each step does and when to use it"
group: "Build workflows"
order: 303
look: chef
words: "step reference node list model tool approval merge stop text brief fields input types"
---

The **Add** menu groups steps by what they do. Steps in the first table call a role you fill on the **Team** tab.

## Steps that do work

| Step | What it does | Calls |
| --- | --- | --- |
| Model step | Writes, plans, checks, or makes an image, video or sound | A model |
| Built-in agent | A model that uses tools until it has an answer | A model and tools |
| Tool step | Does one thing in an app, such as posting a message | A tool |
| HTTP request | Calls any web API | A REST API connection |
| Look up | Finds passages in your notes or documents | A knowledge source |
| Vector store | Stores text and finds it by meaning | A model that makes embeddings |
| Agent | Hands the job to an outside agent and waits | An agent |
| Automation | Runs a workflow in n8n or another engine | A workflow |
| Run a workspace | Runs another workflow as a sub-task | A workspace |

These three also do work, with no model and no cost:

| Step | What it does |
| --- | --- |
| Image | Resizes, crops, adds text or a logo, and converts images |
| Video and sound | Trims, joins, captions and converts |
| Text | Fills in a template |

## Steps that decide

| Step | What it does |
| --- | --- |
| If / Switch | Takes a path by rules |
| AI router | A model reads the text and picks a path |
| Merge | Brings paths back together |
| Code | Runs JavaScript on the data |
| Workspace store | Remembers values between tasks |
| Wait | Pauses until a time or a call |
| Respond | Answers the system that called a webhook |
| Stop | Ends the task as done or failed |

## Steps for people

| Step | What it does |
| --- | --- |
| Approval | Asks someone in your team |
| Ask | Asks anyone, by email or in a channel |

## Settings most steps share

- **Step key** is the step's short name. Other steps read its result with it. Renaming it updates them
- **Optional** skips the step when its role is empty, so the task carries on
- **Turned off** skips the step and passes its input along
- **Retries** try again after an outage. By default a step makes up to 3 attempts and waits longer each time. Agent and Automation steps aren't retried unless you say so, because they may already have done something
- **Give up after** sets a time limit. Time spent waiting for a person doesn't count

## The model step

- **Makes** sets the result: text, JSON, image, video or sound
- **Maximum output tokens** limits the length. The default is 4,000
- **Files to read** hands images, PDFs and text files to the model. Up to 20 files and 30 MB for a step
- **JSON Schema** describes the shape of a JSON answer. An answer that doesn't fit is tried again with the reasons

Choose a model that can read what you attach. Claude, GPT and Gemini read images and PDFs. Models in Ollama and LM Studio read images only, if they can see at all. Text files work with every model.

## Brief fields

| Type | Takes |
| --- | --- |
| Text | One line |
| Long text | Several lines |
| Number | A number, with an optional lowest and highest value |
| Email | An email address |
| Link | A web address |
| Date | A date |
| Choice | One of a list. The list can come from an API |
| Yes or no | A tick |
| File | An upload of up to 50 MB |

A field can be required, have a default and have help text. For a [form](/docs/forms-and-chat), you can also say which page it's on.
