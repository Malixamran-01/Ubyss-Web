---
title: Put it online for a team
summary: A small server, a domain and invites
group: Run
order: 8
look: crown
words: https domain server caddy invite smtp hosted
---

A small Linux server with 2 processors and 4 GB of memory is enough for about 20 people. You also need a domain, with ports 80 and 443 open.

1. Point the domain at the server
2. Copy `.env.example` to `.env`, then fill in the domain and a long database password
3. Start it with the command below
4. Open your domain, enter the setup code and invite people from **Settings**, **Members**

```sh
docker compose -f compose.yaml -f compose.hosted.yaml up -d
```
