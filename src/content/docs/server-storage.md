---
title: "Where files are kept"
summary: "Database, disk or an S3 bucket"
group: "Host it yourself"
order: 805
look: cloud
words: "file storage s3 r2 minio disk database bucket"
---

Files that tasks make go into the database at first. That is simple and is part of every backup. Move them when they take up a lot of space.

| Choice | Setting | Good for |
| --- | --- | --- |
| Database | `UBYSS_FILES=db` | Starting out |
| Disk | `UBYSS_FILES=disk` | One server with plenty of disk |
| S3 | `UBYSS_FILES=s3` | Many files, or several servers |

## Use a bucket

Cloudflare R2, Backblaze B2, MinIO and AWS S3 all work. Make a private bucket for Ubyss, then set:

```ini
UBYSS_FILES=s3
UBYSS_S3_ENDPOINT=https://<account>.r2.cloudflarestorage.com
UBYSS_S3_REGION=auto
UBYSS_S3_BUCKET=ubyss-files
UBYSS_S3_ACCESS_KEY_ID=…
UBYSS_S3_SECRET_ACCESS_KEY=…
```

Files you already have stay where they are and still open.

The ordinary daily backup doesn't copy a bucket. Use the [recovery setup](/docs/back-up#encrypted-copies-off-the-server), which does.

## Limits

Each workspace starts with 200 MB. Change the default with `UBYSS_WORKSPACE_STORAGE_MB`, or one workspace in its **Settings**. A workspace can also keep files in [its own cloud drive](/docs/files-and-library#keep-files-somewhere-else).

## Delete old work by itself

`UBYSS_RUN_RETENTION_DAYS` removes the contents of finished tasks after that many days. Costs, times and steps stay for Insights. A workflow can have its own rule in its **Run settings**.
