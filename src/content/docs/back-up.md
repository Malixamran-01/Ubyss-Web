---
title: "Back up and restore"
summary: "Daily copies, restoring and off-site backups"
group: "Host it yourself"
order: 804
look: moon
words: "backup restore master key disaster recovery restic off-site s3"
---

Two things matter: the database and the **master key**. The key unlocks your saved secrets, so a backup without it can't bring your connections back.

## Daily backups

The Docker setup makes a backup every day at 03:15 UTC in the `backups` folder. It keeps 14 days and puts the master key beside them.

Make one now:

```sh
docker compose exec backup sh /backup.sh now
```

Change the time and how long they are kept in `.env`:

```ini
UBYSS_BACKUP_AT=03:15
UBYSS_BACKUP_KEEP_DAYS=14
```

> **These backups are on the same server.** Copy the folder somewhere else as well. Anyone who has both a backup and the key can read your secrets, so keep them in a safe place.

## Restore a backup

```sh
sh deploy/restore.sh backups/ubyss-20261218-031500.dump
```

It asks you to confirm, stops Ubyss, replaces the whole database, puts the master key back and starts Ubyss again. Everything since that backup is lost.

Restoring can't undo what tasks already did elsewhere, such as emails they sent.

## Encrypted copies off the server

The recovery setup keeps encrypted copies in an S3-compatible bucket and checks that each one can be read. It replaces the daily backup above.

1. Make a private bucket in a separate account
2. Set `UBYSS_BACKUP_REPOSITORY`, `UBYSS_BACKUP_PASSWORD` and the backup keys in `.env`
3. Build it and prepare the bucket once

```sh
docker compose -f compose.yaml -f compose.recovery.yaml build backup
```

```sh
docker compose -f compose.yaml -f compose.recovery.yaml run --rm --no-deps backup init
```

4. Start it

```sh
docker compose -f compose.yaml -f compose.recovery.yaml up -d --build
```

5. List the copies

```sh
docker compose -f compose.yaml -f compose.recovery.yaml run --rm --no-deps backup list
```

> Keep the backup password somewhere other than this server. Without it, nobody can open these copies.

## What isn't included

- Files in Google Drive, Dropbox and other storage connections. They stay in those accounts
- With the daily backup, files on disk or in your own S3 bucket. The recovery setup does copy those
- Downloaded local models
- Your `.env` file. Keep a copy of it yourself

## With Node only

Stop Ubyss and copy the whole `data` folder. It holds the database and the master key.

## Practise

Restore a backup on another machine once, before you need to. Check that people can sign in, a connection tests as *Working* and files open.
