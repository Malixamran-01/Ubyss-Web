---
title: "Connect apps and MCP servers"
summary: "Slack, Gmail, GitHub, Google, databases and any MCP server"
group: "Connections"
order: 406
look: crab
words: "mcp server tools app slack gmail google sheets github notion postgres oauth integration"
---

## Find an app

Search the catalogue for the app you use. Many entries are MCP servers run by the app's own maker, and others are built for Ubyss, such as Slack, Gmail, GitHub, Google Sheets, Google Drive and Postgres.

After you connect, each action in the app is a tool. Fill a **tool** role with the connection, then add a **Tool step** and choose the action. Lists such as channels or repositories load live where the app allows it.

## Add any MCP server

1. Choose **Add your own**, then **MCP server**
2. Enter its address, such as `https://mcp.example.com/mcp`
3. Sign in, or paste a token if it needs one
4. Save. Ubyss lists its tools

For a server that runs on your own computer, offer it through the [Local Bridge](/docs/your-own-plan):

```sh
ubyss-bridge target add my-server --http http://localhost:3000/mcp
```

Or start it from a command:

```sh
ubyss-bridge target add my-server --stdio "npx my-mcp-server"
```

## Decide what each tool may do

Open **Tool permissions** in the connection's menu. A sensible start is to allow tools that read, ask first for tools that write, and set tools you will never need to *Never*. [More about rules](/docs/rules)

## Gmail and Google

To use Gmail, the person who runs the server registers a Google app once.

1. In Google Cloud, enable the Gmail API and create a web OAuth client
2. Register the callback address shown in Connections. It ends in `/v1/oauth/callback`
3. Set `UBYSS_GMAIL_CLIENT_ID` and `UBYSS_GMAIL_CLIENT_SECRET` on the server and restart it
4. In Ubyss, add **Gmail** and sign in with Google

While the Google app is in testing, add each person as a test user there.

## An app with only an API

Use a **REST API** connection and [HTTP request steps](/docs/http-requests).
