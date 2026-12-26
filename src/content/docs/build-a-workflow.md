---
title: "Build a workflow"
summary: "From an empty canvas to a published version"
group: "Build workflows"
order: 302
look: beret
words: "steps canvas connect draft publish editor assistant describe tutorial"
---

This guide builds a small workflow that drafts a reply to a customer and asks you before it's finished. It takes about ten minutes.

<figure><picture><source media="(max-width: 640px)" srcset="/shots/editor-phone.webp"><img src="/shots/editor.webp" alt="A workflow in the editor" loading="lazy" decoding="async"></picture><figcaption>A workflow in the editor, with sample data</figcaption></figure>

## Before you start

You need a workspace, and a [connected model](/docs/connect-a-model). The mock model is fine for a first try.

## 1. Open the editor

In your workspace, open **Workflows** and create a new one. You can also begin with:

- **Templates**, for ready-made workflows such as *Support reply* or *Meeting notes to actions*
- **Import**, for a workflow file or a web address
- A description in your own words. The assistant drafts the steps, and nothing is saved until you save it

## 2. Decide what the brief asks for

Click the empty canvas to see the workflow's settings. Under the brief, add the fields a person fills in to start a task.

1. Name the first field *Message* and make it **Long text**
2. Add *Tone* as a **Choice** with a default

The first field must be text, because it's the box people type in. Give the others defaults so nobody has to fill them each time. [All field types](/docs/steps#brief-fields)

## 3. Add a model step

1. Choose **Add**, then **Model step**
2. Pick a role, or make a new one called *Writer*
3. Write the prompt

```text
Write a reply to this customer in a {{input.tone}} tone.

{{input.message}}
```

The parts in double braces are filled in when the task runs. Press `{{` or use the list beside the prompt to see what you can use. [More about values](/docs/values)

## 4. Add an approval

1. Drag from the dot on the right of the model step and add an **Approval**
2. Title it *Send this reply*
3. Under **Show the approver**, put `{{steps.draft.output}}`, using your step's own key
4. Choose the model step as the one to run again when changes are asked for

## 5. Test it

Choose **Save draft**, then test it. Fill in a brief and run every step, or stop at one of them. A test is a real task, so its calls cost what they cost.

## 6. Publish

Choose **Publish**, write what changed, and publish the version. New tasks and triggers use it from now on. Tasks already running keep the version they started with.

## Where to go from here

- [See every kind of step](/docs/steps)
- [Take different paths and repeat work](/docs/branches-and-loops)
- [Test with real data and compare versions](/docs/test-and-publish)
- [Start it without pressing a button](/docs/start-tasks)
