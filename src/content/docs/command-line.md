---
title: "The command line"
summary: "Run tasks and move workspaces from a terminal"
group: "Developers"
order: 702
look: computer
words: "cli terminal command script ci export import token"
---

The `ubyss` command starts tasks, moves workspaces between servers and runs the security check. It needs Node 22 and an access token.

## Install

It comes with the project. In the project folder:

```sh
npm link -w apps/cli
```

## Sign in

Make a token in **Settings**, **Access tokens**, then:

```sh
ubyss login --url https://ubyss.example.com --token cnc_…
```

The address and token are saved for your user in `~/.ubyss/cli.json`. In a build, set `UBYSS_URL` and `UBYSS_TOKEN` instead. They win over the saved ones.

## Run a task

```sh
ubyss run "Research Brief" research-brief --brief topic="Water" --wait
```

Repeat `--brief` for each field, or put them all in a JSON file with `--brief-file`. `--wait` follows the task to its end.

## Commands

| Command | What it does |
| --- | --- |
| `ubyss whoami` | Shows who the token belongs to |
| `ubyss workspaces` | Lists workspaces |
| `ubyss run <workspace> <task-type>` | Starts a task |
| `ubyss task <task-id>` | Shows a task's status, cost and result |
| `ubyss export <workspace> --out <file>` | Saves a workspace to a file, without secrets |
| `ubyss import <file> --name <name>` | Makes a workspace from a file |
| `ubyss check --fail-on high` | Runs the security check. It exits with 1 when it finds something at that level |
| `ubyss git status` | Shows what differs from Git |
| `ubyss git push -m "message"` | Sends your changes to Git |
| `ubyss git pull` | Brings changes in from Git |

`check` and `git` need a token that may **Manage the organisation**. Only owners can make one. Give it an end date and keep it for these jobs, because it can also change the organisation's settings.

Add `--json` to any command to get the answer as JSON. A workspace can be its name or its ID.

## In a build

```yaml
- name: Security check
  run: node apps/cli/ubyss.mjs check --fail-on high
  env:
    UBYSS_URL: https://ubyss.example.com
    UBYSS_TOKEN: ${{ secrets.UBYSS_TOKEN }}
```
