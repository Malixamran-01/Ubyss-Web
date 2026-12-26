---
title: "Keep accounts safe"
summary: "Authenticator apps, passkeys, tokens and the security check"
group: "Costs and team"
order: 604
look: crown
words: "security password mfa 2fa totp passkey recovery token audit check"
---

## Protect your own account

Open **Settings**, **Security**.

- **Authenticator app** asks for a code when you sign in. Save the recovery codes somewhere safe
- **Passkeys** let you sign in with your fingerprint, face or a security key

Passkeys need `localhost` or an HTTPS address. They belong to that address, so if it changes you add them again.

## Access tokens

A token lets a script or an agent act as you. Make one in **Settings**, **Access tokens**.

1. Name it after what will use it
2. Tick only what it needs
3. Choose when it ends. The form suggests 90 days
4. Copy it. It's shown once

A token can never do more than you can. **Approve tasks and answer their questions** is off unless you tick it, so an agent can't approve its own work by accident. **Manage the organisation** is for owners, and only [the command line's](/docs/command-line) security check and Git need it.

## The security check

Owners can open **Settings**, **Security check**. It lists things worth fixing, how serious they are and where to go. It changes nothing itself. Among other things it looks for:

- Credentials that may be sent to any host
- Webhooks protected only by their address
- Public forms and chats
- Tokens that never end, haven't been used, or can manage the organisation
- Owners with no second factor
- Workflows that write to other systems with no approval

You can also run it [from the command line](/docs/command-line) and fail a build when it finds something serious.

## What Ubyss does for you

- Keys and secrets are encrypted at rest, and never shown again or put in prompts
- Each module can contact only the addresses it lists
- Workflow code runs in a sandbox with no network and no files
- Calls that change something outside are written down before they are sent, so a restart doesn't send them twice

## What stays with you

- The server's updates, firewall and disk encryption
- The master key and backups
- What your model providers do with the text you send them. Read their data terms
- Reading what you approve
