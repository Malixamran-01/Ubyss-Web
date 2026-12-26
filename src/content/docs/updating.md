---
title: "Update Ubyss"
summary: "Get a new version safely"
group: "Host it yourself"
order: 803
look: sunrise
words: "update upgrade version migrate rollback release"
---

## With Docker

1. Take a backup first

```sh
docker compose exec backup sh /backup.sh now
```

2. Get the new version of the project

```sh
git pull
```

3. Build and restart

```sh
docker compose up -d --build --wait
```

If you use more Compose files, such as `compose.hosted.yaml`, name them all each time.

The database is updated when Ubyss starts. Running tasks carry on from their last finished step. People with the app open are offered **Reload**.

## With Node

Stop it, copy the `data` folder, then:

```sh
git pull
```

```sh
npm install
```

```sh
npm run build:web
```

```sh
npm start
```

## Go back

An older version can't read a database that a newer one has updated. To go back, check out the older version, start it, and [restore the backup](/docs/back-up#restore-a-backup) you took before the update.
