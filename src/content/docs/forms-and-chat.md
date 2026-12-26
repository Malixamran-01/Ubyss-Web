---
title: "Forms and chat"
summary: "Let people outside your team start tasks"
group: "Start tasks"
order: 504
look: puppy
words: "form chat widget embed public website customer link"
---

> Anyone with the link can start tasks that spend your budget. Set a low budget for each task and a monthly budget before you share it.

## Make a form

A form shows a workflow's brief as a web page.

1. Add a trigger and choose **A form**
2. Give it a title and an introduction
3. Say what people see at the end: a message, or another page
4. Save and share the address, which looks like `https://ubyss.example.com/f/…`

Each answer starts a task. To split a long form into pages, set the page of each field in the workflow's brief.

## Make a chat

1. Add a trigger and choose **A chat**
2. Set a title and a greeting
3. Choose who answers
4. Save and share the address, which looks like `https://ubyss.example.com/c/…`

| Who answers | Best for |
| --- | --- |
| A workflow | Answers that need steps, look-ups or approvals. Each message is a task |
| A model role | Quick conversation. It remembers what was said |

In a workflow, the first text field holds the new message and `{{payload.history}}` holds the conversation so far.

### Put the chat on your website

List your site under **Sites that may show it**, such as `https://example.com`. Then add this line to your page:

```html
<script src="https://ubyss.example.com/embed/chat.js" data-chat="https://ubyss.example.com/c/<token>" defer></script>
```

A bubble appears in the corner and opens the chat.

## Stop it

Turn off or delete the trigger, and the address stops working.
