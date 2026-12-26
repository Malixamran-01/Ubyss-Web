---
title: "Files and the library"
summary: "Find, share and store what tasks make"
group: "Use Ubyss"
order: 204
look: butterfly
words: "files library upload download public link share storage drive s3 dropbox"
---

Images, videos, sounds and documents made by a task stay with it. The workspace's **Library** tab brings them together.

## Use the library

Search by name, switch between a grid and a list, and move items into folders. Folders tidy the view and don't change the task the file came from.

## Give a task a file

A workflow with a **File** field takes an upload in its brief. A file can be up to 50 MB. An upload that no task uses is deleted within a day.

## Share a file with someone outside

Public links are off until you turn them on for a workspace.

1. In the workspace's **Settings**, allow public links
2. Open the file and make a link
3. Choose how long it lasts: 1 hour, 1 day, 7 days or 30 days

Anyone with the address can open the file without signing in, until the link ends or you revoke it. Each link counts how often it was opened. Turning public links off ends every link at once.

## Space for files

Each workspace starts with 200 MB. **Settings**, **Storage** shows how much is used. An owner can set another limit, from 1 MB to 1 TB.

When a workspace is full, saving a file fails until you delete old tasks or raise the limit. Deleting a task removes its files within the hour.

## Keep files somewhere else

New files can go to a storage connection instead of the server:

- Google Drive, where Ubyss sees only the files it made
- Dropbox or OneDrive, inside the app's own folder
- MEGA
- A WebDAV share, such as Nextcloud or a Synology
- An S3-compatible bucket, such as AWS S3, Cloudflare R2, Backblaze B2 or MinIO

Add the connection first, then choose it under **Storage**. Ubyss writes, reads and deletes a test file before switching. Files you already have stay where they are and still open.
