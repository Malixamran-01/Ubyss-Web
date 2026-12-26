---
title: "Example workflows"
summary: "Complete patterns you can copy"
group: "Build workflows"
order: 315
look: fox
words: "examples recipes patterns templates support research content use case"
---

Start from **Templates** on the Workflows tab, or copy one of these patterns.

## Ready-made templates

| Template | What it does |
| --- | --- |
| Support reply | Sorts a customer message and drafts a reply for approval |
| Meeting notes to actions | Pulls decisions and actions out of notes |
| Article with review | Outlines, drafts and reviews an article |
| Translate and check | Translates, translates back and lists changes in meaning |
| Company brief | Searches for a company and prepares you for a first call |
| CSV cleanup | Tidies and counts a pasted table, then sums it up |
| Announcement posts | Writes a short post, a long post and an email |
| Answer from the handbook | Looks up a question and answers with quotes |

## Sort, answer, approve, send

For support inboxes. Start it with new mail or a webhook.

1. **AI router** sorts the message into *Question*, *Refund* and *Other*
2. **Look up** finds the matching part of your handbook
3. **Model step** writes the reply from those passages
4. **Approval** shows the message and the draft
5. **Tool step** sends it

## Draft and review until it passes

For reports and articles. A second model catches what the first one missed.

1. **Model step** *draft* writes the text
2. **Model step** *review* answers in JSON with `verdict` and `problems`
3. A loop goes from *review* back to *draft* until `verdict` is `pass`, for up to 3 rounds
4. **Approval** asks you

Use a different model for the review. It's more likely to disagree.

## One task for each item

For content plans and long lists.

1. **Model step** plans the week and answers with a JSON list
2. **Approval** checks the plan
3. **Run a workspace** starts the *Write a post* workflow for each item, 3 at a time
4. **Merge** or a last model step brings the posts together

## A weekly report

1. A **schedule** starts it on Monday at 8
2. Several **HTTP request** steps read your figures side by side
3. **Code** works out the changes since last week
4. **Model step** explains them in plain words
5. The channel gets the result

## Pick up only what is new

1. **Workspace store** reads the last item handled
2. **HTTP request** reads the latest items
3. **Code** keeps the new ones
4. **If / Switch** stops when there are none
5. After the work, **Workspace store** saves the newest item
