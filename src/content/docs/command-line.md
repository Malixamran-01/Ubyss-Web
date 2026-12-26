---
title: Use the command line
summary: Run tasks and move workflows from a terminal
group: Build
order: 6
look: computer
words: cli script token login run export import git ci check
---

The `ubyss` command comes with the project and needs Node 22. Run this in the project folder to put it on your path.

```sh
npm link -w apps/cli
```

Create a token in **Settings**, **Access tokens**. It can never do more than your own role.

```sh
ubyss login --url http://localhost:8787 --token <token>
```

## Run a task

`--wait` holds until the task ends.

```sh
ubyss run "Research Brief" research-brief --brief topic="Water" --wait
```

## Move a workflow

```sh
ubyss export "Research Brief" --out research.json
ubyss import research.json --name "Research copy"
```

## Keep workflows in Git

```sh
ubyss git status
ubyss git push -m "Tighten the review step"
ubyss git pull
```

## Check security in CI

This fails the build when it finds something at that level or above.

```sh
ubyss check --fail-on high
```
