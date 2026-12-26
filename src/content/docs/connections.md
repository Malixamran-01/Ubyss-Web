---
title: "How connections work"
summary: "Add, test, share and turn off outside systems"
group: "Connections"
order: 401
look: headphones
words: "connection credential key share test status catalogue module marketplace delete limit"
---

A connection is one outside system Ubyss may use, with its key, prices and limits. Add it once and any workspace can call it, unless you restrict it.

<figure><picture><img src="/shots/catalogue.webp" alt="The connection catalogue" loading="lazy" decoding="async"></picture><figcaption>The connection catalogue, with sample data</figcaption></figure>

## Add a connection

1. Open **Connections** and choose **Add a connection**
2. Search for the app or model, or look through **Featured**, **Free**, **Your organisation** and **Directory**
3. Fill in the form. Some services ask you to sign in instead of pasting a key
4. Save. Ubyss tests it at once

If your service isn't listed, use **Add your own** to connect an MCP server, a REST API or a module file.

## What kinds there are

| Kind | What a workflow uses it for | Examples |
| --- | --- | --- |
| Model | Write, plan, check and make media | OpenAI, Claude, Gemini, OpenRouter, Ollama |
| Tool | Do one thing in an app | MCP servers, REST APIs, Slack, Gmail |
| Agent | Hand over a whole job | Claude Code, Codex, A2A agents |
| Workflow | Run an outside automation | n8n, any webhook |
| Knowledge | Find passages | A notes folder, a search service |
| Storage | Keep files | Google Drive, Dropbox, an S3 bucket |
| Events and channels | Start tasks and send messages | GitHub, feeds, Slack, Telegram, email |

## Status

| Status | What to do |
| --- | --- |
| Working | Nothing |
| Needs a look | Open it. The key was refused, or it hit a limit |
| Can't reach | Check that the service is running and the address is right |
| Turned off | Someone switched it off. Tasks can't call it |
| Not tested | Choose **Test again** |

## The connection's menu

- **Test again** checks that it still answers
- **Tool permissions** sets what each tool may do
- **Models and settings** holds the models, prices and options
- **Workflow rate limit** spaces calls out, such as 60 a minute. Extra calls wait
- **Sharing** decides who can use it
- **Delete connection** is refused while it still holds files

Turning a connection off stops every task from calling it at once. Use that first if you think a key has leaked, then replace the key at the service.

## Share or restrict

A connection is open to your organisation unless you restrict it. When restricted, choose people and workspaces, and give each **Can use** or **Can edit**. Tasks in other workspaces can't call it. Owners see every connection.

## Save a key once

Under **Credentials** you can save a key, a username and password, a header or an OAuth app, and use it in several connections. Changing the saved value updates them all.

List the hosts a credential may be sent to. A connection that tries to send it anywhere else is refused.

## How secrets are kept

Keys are encrypted before they are stored and are never shown again, not even to the person who typed them. They are never part of a prompt, an export or a trace. You can also read them from [your own vault](/docs/secret-stores).

## Modules in the catalogue

Each entry shows who stands behind it: **Official**, **Verified** or **Community**. Some say **Review needed**. An owner reads what the module may reach before allowing it. A module can only contact the addresses it lists.
