---
title: Back up and restore
summary: Daily copies, and how to bring one back
group: Run
order: 9
look: moon
words: backup restore dump master key database
---

Ubyss saves a copy of the database once a day and keeps 14 days of them in the backups folder, with the master key beside them. Without that key, saved secrets in a backup cannot be read.

Copy that folder to another machine too. To take a backup now:

```sh
docker compose exec backup sh /backup.sh now
```

## Restore one

It asks before it replaces anything.

```sh
sh deploy/restore.sh backups/ubyss-20261218-031500.dump
```
