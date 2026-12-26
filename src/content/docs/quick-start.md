---
title: "Install Ubyss"
summary: "Run it on your computer or a server"
group: "Start here"
order: 102
look: hardhat
words: "docker install setup code run node local self host start owner account"
---

Ubyss runs as one service with a database. You can run it with Docker, or with Node alone for a quick look.

> **Before you start:** you need a copy of the project. Copies are shared by request for now, and the request form isn't open yet. See [Get Ubyss](/get).

## With Docker

Docker is the best choice for real use. It starts Ubyss, a Postgres database and a daily backup.

You need [Docker](https://docs.docker.com/get-started/get-docker/) with Compose, and about 5 GB of memory free for its containers.

1. Open a terminal in the project folder
2. Build and start everything

```sh
docker compose up -d --build --wait
```

3. Read the setup code from the log

```sh
docker compose logs ubyss
```

4. Open `http://localhost:8787`
5. Enter the setup code, then your name, email and a password of at least 10 characters

That first account is the **owner**. Nobody can create it without the setup code, so a server that others can reach is safe while you set it up.

## With Node only

This needs Node 22 or newer and no database server. Data is kept in the `data` folder.

```sh
npm install
```

```sh
npm run build:web
```

```sh
npm start
```

Open `http://127.0.0.1:8787` and create the owner account. In this mode Ubyss listens only on your own computer, so it asks for no setup code.

## Stop and start it again

```sh
docker compose stop
```

```sh
docker compose start
```

Tasks that were running carry on from their last finished step. Your data stays in Docker volumes.

> **Careful:** `docker compose down -v` deletes the volumes, and with them your data and the key that unlocks your saved secrets.

## What to do next

1. [Run your first task](/docs/first-task) with the free mock model
2. [Connect a model](/docs/connect-a-model)
3. [Put it online](/docs/put-it-online) when your team wants to use it
4. [Check your backups](/docs/back-up)
