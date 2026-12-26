---
title: "Put Ubyss in your product"
summary: "Embed the app with your own name and sign-in"
group: "Developers"
order: 706
look: crown
words: "embed iframe white label brand jwt logo accent sso"
---

You can show Ubyss inside your own product, with your name and colours, and sign people in for them. Set these on the server, then restart it.

> **Ask us first.** Using your own name and logo, or putting Ubyss inside another product, needs an agreement with us.

## Your brand

```ini
UBYSS_BRAND_NAME=Acme Ops
UBYSS_BRAND_LOGO=https://acme.example.com/logo.svg
UBYSS_BRAND_ACCENT=#0a7d5a
```

The logo can be an HTTPS address or a file of up to 256 KB. Set `UBYSS_BRAND_POWERED_BY=off` to hide the line under the sign-in form.

## Allow your site to show it

```ini
UBYSS_EMBED_ORIGINS=https://app.acme.example.com
UBYSS_EMBED_SECRET=<32 characters or more>
```

## Sign people in

Your server makes a short-lived token and the browser posts it into the frame.

1. Make a JWT signed with HS256 and the secret

```json
{
  "email": "ada@example.com",
  "name": "Ada",
  "role": "runner",
  "iat": 1789000000,
  "exp": 1789000300,
  "jti": "a-new-id-every-time"
}
```

2. Post it to the frame

```html
<iframe name="ubyss" title="Workflows"></iframe>
<form method="post" target="ubyss" action="https://ubyss.example.com/v1/auth/embed">
  <input type="hidden" name="token" value="…">
  <input type="hidden" name="to" value="/inbox">
</form>
<script>document.forms[0].submit();</script>
```

## The rules

- A token lasts at most 10 minutes and works once
- The role can be `viewer`, `runner` or `editor`. Without one, a new person is a Runner. Nobody can become an owner this way
- The session lasts 12 hours
- It signs in only accounts that embedding created. An email that already signs in another way is refused

Serve Ubyss over HTTPS. Otherwise browsers block its cookies inside a frame.

To embed only a chat, use the [chat widget](/docs/forms-and-chat#put-the-chat-on-your-website) instead.
