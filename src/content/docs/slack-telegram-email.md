---
title: "Slack, Telegram and email"
summary: "Get results where your team talks, and start tasks from there"
group: "Start tasks"
order: 506
look: butterfly
words: "slack telegram email gmail channel notify approve bot message smtp inbound"
---

A channel links one Slack channel, Telegram chat or email address to a workspace. It can send three things: **Results**, **Approvals and questions** and **Problems**. A message sent there can start a task, and the answer comes back in the same thread.

## Slack

1. Create a Slack app and add it to your Slack workspace
2. In Ubyss, add a **Slack** connection with the bot token, which starts with `xoxb-`, and the signing secret
3. Copy the address Ubyss shows into the app's **Event Subscriptions** and **Interactivity** pages in Slack
4. Invite the app to your channel
5. In the workspace's **Settings**, under **Channels**, add the channel with its ID

Slack has to reach your Ubyss, so it needs a public HTTPS address.

## Telegram

1. Message `@BotFather` in Telegram, send `/newbot` and copy the token
2. Add a **Telegram** connection with the token
3. Write to your bot. It answers with the chat ID
4. Add a channel with that ID

Telegram works without a public address, because Ubyss can collect the messages itself.

## Email

For results and notices by email, add an **Email** connection with your mail server's details. To start tasks by email, your mail provider must also pass incoming mail to the address Ubyss shows.

## Approve from Gmail

With your own [Gmail connection](/docs/apps-and-mcp#gmail-and-google), add a channel that sends approvals. Reply with only `okay` or `reject` from the same account.

## Who can start tasks

| Choice | Meaning |
| --- | --- |
| Linked people | Only people who linked their chat account to Ubyss. Tasks run with their own permissions |
| Anyone in the chat | Tasks run as the person who added the channel |

To link yours, choose **Link my account** and send the bot the message it shows, such as `link 123456`. Approving from a chat always needs a linked account.
