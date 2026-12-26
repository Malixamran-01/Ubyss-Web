---
title: "Put it online for your team"
summary: "A domain, HTTPS and email"
group: "Host it yourself"
order: 802
look: lightning
words: "hosted server https domain dns caddy vps email smtp proxy nginx phone"
---

This sets up Ubyss on a server with its own address and HTTPS. It takes about half an hour, plus the time DNS needs.

## You need

- A Linux server with Docker, 2 processors and 4 GB of memory
- A domain name you can change
- Ports 80 and 443 open

## 1. Point the domain at the server

At your domain provider, add an `A` record, such as `ubyss.example.com`, with the server's IP address. Add an `AAAA` record too if it has an IPv6 address.

## 2. Write the settings

On the server, in the project folder:

```sh
cp .env.example .env
```

Open `.env` and set at least these:

```ini
UBYSS_DOMAIN=ubyss.example.com
POSTGRES_PASSWORD=<a long random password>
```

Choose the database password before the first start. Changing it later means changing it in the database too.

## 3. Start it

```sh
docker compose -f compose.yaml -f compose.hosted.yaml up -d --build --wait
```

Caddy gets the HTTPS certificate by itself. Use both files each time you run a `docker compose` command for this server.

## 4. Create the owner account

```sh
docker compose -f compose.yaml -f compose.hosted.yaml logs ubyss
```

Open `https://ubyss.example.com`, enter the setup code from the log and create your account. Then [invite your team](/docs/members).

## Set up email

Email is used for password resets, digests and questions to people outside. Any SMTP service works.

```ini
UBYSS_SMTP_URL=smtps://user:password@smtp.example.com:465
UBYSS_MAIL_FROM=Ubyss <ubyss@example.com>
```

Run the start command again afterwards. Then send yourself a test in **Settings**, **Notifications**.

## If you have your own proxy

Use the plain Compose file and point nginx, Caddy or a tunnel at port 8787. Set:

```ini
UBYSS_PUBLIC_URL=https://ubyss.example.com
```

Your proxy must pass on WebSockets and must not buffer event streams. Also set `UBYSS_BEHIND_PROXY=true` in a [Compose override](/docs/install-options#change-a-setting), so rate limits and the audit trail see people's real addresses. Set it only when a proxy is really there.

## Before you invite people

- Check that the address opens on a phone that isn't on your network
- Turn on a [second factor](/docs/sign-in-security) for every owner
- [Take a backup](/docs/back-up) and copy it off the server
- Run the security check in **Settings**
