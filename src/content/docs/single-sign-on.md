---
title: "Single sign-on"
summary: "Google, GitHub, OpenID Connect and SAML"
group: "Costs and team"
order: 605
look: crown
words: "sso saml oidc okta azure entra google github keycloak authentik login"
---

The person who runs the server sets this up with [environment variables](/docs/settings-reference), then restarts Ubyss. **Settings**, **Single sign-on** shows what is on and the values to copy.

`UBYSS_PUBLIC_URL` must be the address people really use, because callbacks are built from it.

> **With Docker**, the Google and GitHub settings go in `.env`. Add the OpenID Connect, SAML and email domain settings in a [Compose override](/docs/install-options#change-a-setting), or Ubyss won't see them.

## Google or GitHub

1. Create an OAuth app at Google or GitHub
2. Register the callback address, with `github` in place of `google` for GitHub

```text
https://ubyss.example.com/v1/auth/oidc/google/callback
```

3. Set the ID and secret

```ini
UBYSS_GOOGLE_CLIENT_ID=…
UBYSS_GOOGLE_CLIENT_SECRET=…
```

For GitHub, use `UBYSS_GITHUB_CLIENT_ID` and `UBYSS_GITHUB_CLIENT_SECRET`.

## Any OpenID Connect provider

This covers Okta, Keycloak, Authentik, Microsoft Entra and others. The callback ends in `/v1/auth/oidc/oidc/callback`.

```ini
UBYSS_OIDC_ISSUER=https://login.example.com
UBYSS_OIDC_CLIENT_ID=…
UBYSS_OIDC_CLIENT_SECRET=…
UBYSS_OIDC_NAME=Company login
```

## SAML

1. Give your identity provider this address

```text
https://ubyss.example.com/v1/auth/saml/metadata
```

2. Give Ubyss the provider's metadata, as a web address, a file path or the XML

```ini
UBYSS_SAML_METADATA=https://login.example.com/metadata.xml
UBYSS_SAML_NAME=Company login
```

Replies must have a signed assertion. Ubyss warns you when the provider's certificate is close to its end date.

## Who may join

Signing in doesn't make someone a member. New people need an invite, unless you allow their email domain:

```ini
UBYSS_SIGNUP_DOMAINS=example.com
```

People who join this way start as Viewers.
