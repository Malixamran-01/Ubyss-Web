---
title: "Keep workspaces in Git"
summary: "Review changes and move them from test to production"
group: "Host it yourself"
order: 809
look: beret
words: "git environment staging production push pull version control gitops"
---

Git keeps your workspaces as files, so you can review changes, go back, and move work from a test server to the real one.

Secrets and model choices are never written to Git. Each server has its own connections.

## Connect a repository

1. Make a private repository
2. Make a token that can read and write its contents
3. Owners open **Settings**, **Git** and enter the HTTPS address, the branch and the token

The files look like this:

```text
workspaces/support/workspace.json
workspaces/support/task-types/reply.json
```

## Push and pull

- **Push** sends what changed here
- **Pull** brings in what changed there
- When something changed on both sides, both stop and show the conflict. You can force one side, which overwrites the other

From a terminal:

```sh
ubyss git status
```

```sh
ubyss git push -m "Shorter reply step"
```

```sh
ubyss git pull
```

## A test server and a real one

1. Connect both to the same repository
2. On the real server, turn on **Read-only**. Workflows there then change only by pulling
3. Build and test on the test server, then push
4. Review the change in Git
5. Pull on the real server

To review properly, let each server use its own branch and merge with a pull request.
