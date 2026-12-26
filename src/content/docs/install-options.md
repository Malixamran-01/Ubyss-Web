---
title: "Installation options"
summary: "Docker, Node, desktop and GPU, compared"
group: "Host it yourself"
order: 801
look: hardhat
words: "requirements docker node desktop gpu nvidia memory postgres pglite compare"
---

## Choose one

| | Docker | Node only | Desktop app |
| --- | --- | --- | --- |
| Best for | Real use, teams | A quick look, development | One person on one computer |
| Database | Postgres | Built in, in the `data` folder | Built in |
| Daily backup | Yes | No. Copy the `data` folder while it's stopped | No |
| Others can reach it | Yes, once you [put it online](/docs/put-it-online) | Only this computer | Only this computer |

[Install Ubyss](/docs/quick-start) has the steps for Docker and Node. [The desktop app](/docs/phone-and-desktop#the-desktop-app) runs from a copy of the project.

## What you need

- **Docker:** Docker with Compose, and about 5 GB of memory for the containers
- **Node:** version 22 or newer
- **A small team's server:** 2 processors and 4 GB of memory is a fair starting point for about 20 people
- **Local models:** much more memory, or a graphics card. Ubyss tells you which models fit

## What runs

| Container | What it does |
| --- | --- |
| `ubyss` | The app, the API and the tasks |
| `postgres` | All your data, with vector search |
| `backup` | A daily copy into `./backups` |

## Use an NVIDIA card

> We haven't tested this setup widely. Check that a local model really runs on the card.

You need the NVIDIA driver, and the NVIDIA Container Toolkit on Linux. Build once with the GPU parts kept, then start:

```sh
docker compose -f compose.yaml -f compose.gpu.yaml build --build-arg LLAMA_GPU=keep ubyss
```

```sh
docker compose -f compose.yaml -f compose.gpu.yaml up -d
```

## Change a setting

With Docker, put settings in a file named `.env` beside `compose.yaml`, then recreate the service:

```sh
docker compose up -d
```

The Compose file passes on the common settings only. For any other, such as single sign-on or command-line agents, add it in a `compose.override.yaml`:

```yaml
services:
  ubyss:
    environment:
      UBYSS_CLI_AGENTS: claude-code
```

Plain `docker compose` commands read that file by themselves. When you name files with `-f`, name this one too, last.

With Node, set them in the environment before `npm start`. [All settings](/docs/settings-reference)
