---
title: "Phone and desktop apps"
summary: "Use Ubyss away from the browser"
group: "Use Ubyss"
order: 207
look: astronaut
words: "mobile android iphone tray app pair relay qr"
---

> **Early versions:** both apps work today, but there is no installer to download and nothing in the app stores yet.

## The desktop app

The desktop app keeps Ubyss in the system tray. Closing its window leaves it running, and **Quit Ubyss** in the tray menu stops it.

From a copy of the project:

```sh
npm run desktop
```

- It uses a Ubyss already running on your computer, or starts one
- **Choose a server** points it at your team's Ubyss instead
- It starts when you sign in to your computer. Untick **Start Ubyss when I sign in** to stop that
- It runs the [Local Bridge](/docs/your-own-plan), so your own Claude Code or Codex can work without a terminal open
- **Local models…** in the tray menu lets Ubyss Cloud, or any server you paired with, [use models on this computer](/docs/local-models#from-ubyss-cloud)

## Pair a phone

1. Open **Settings**, **Phones**
2. Choose **Show code**
3. Scan it with the Ubyss app

The code works once and lasts ten minutes. The phone gets its own access token for everyday work, which ends after 90 days or when you remove the phone.

## When Ubyss runs on your own computer

A phone can't reach your computer until an owner turns on **Remote access** in **Settings**, **Phones**. Phones then connect while the computer is awake, either over the same network or through a relay. The relay passes on encrypted traffic it can't read.

A Ubyss with its own HTTPS address needs none of this. Phones reach it directly.
