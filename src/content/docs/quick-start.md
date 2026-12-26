---
title: Quick start
summary: Start Ubyss on your own computer
group: Start here
order: 1
look: hardhat
words: docker install setup code run node
---

You need Docker and a copy of the Ubyss project. Run this in its folder.

```sh
docker compose up -d --build --wait
```

Read the setup code from the log.

```sh
docker compose logs ubyss
```

Open `http://localhost:8787`, enter the code and create the owner account.

## Without Docker

You need Node 22 or newer. Your data stays in the data folder.

```sh
npm install
npm run build:web
npm start
```

Open `http://127.0.0.1:8787` and create the owner account.
