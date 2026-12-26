---
title: "Test, publish and go back"
summary: "Drafts, pinned data and versions"
group: "Build workflows"
order: 313
look: bowler
words: "test draft pin version restore publish history debug sample"
---

## Drafts and versions

Saving keeps a **draft**. Tasks and triggers go on using the published version until you publish the draft. Each publish makes a new version with your note.

**Versions** lists them all. You can compare any version with what you have now, or restore it into the draft. Restoring changes nothing live until you publish.

## Test the draft

1. Save the draft and choose to test it
2. Fill in a brief. It starts with the last task's brief
3. Run every step, or only up to one of them

A test is a real task marked as a test. Its calls cost what they cost, and its approvals come to your inbox.

## Pin a result to save time and money

Select a step and choose **Pin the sample output**, or paste your own. Test runs then use the pinned result instead of running the step, so you can work on a later step without paying for the earlier ones again.

Pins only affect tests. Publishing removes them. Approvals, branches, routers, and image and video steps always run.

## Look at real data

Select a step to see what went in and what came out in the last task. To use another task, open it and choose **Debug in editor**. If a step failed there, the assistant can explain why and suggest a corrected step.

## Settings for running

Choose **Run settings** from a workflow's menu:

- **Most at once** limits how many of its tasks run together. The rest wait in line
- **What to keep** decides which finished tasks keep their contents and for how long. Costs and timings always stay
- **Minutes saved per task** lets [Insights](/docs/insights) show the time saved

## Share a workflow

**Export file** downloads one workflow with the roles it calls. **Import** adds one from a file or web address. Roles the workspace lacks are added empty, so fill them before the first run.
