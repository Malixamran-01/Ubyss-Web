---
title: "Single sign-on"
summary: "SAML, OpenID Connect, Google and GitHub"
group: "Costs and team"
order: 605
look: crown
words: "cloud domain dns txt sso saml oidc okta azure entra google github keycloak authentik login password"
---

Let people sign in with their company account. You set it up in the app, test it, then turn it on.

| | Your own server | Ubyss Cloud |
| --- | --- | --- |
| Who it covers | Everyone on the server | Your organisation |
| Who can set it up | Owners of the server's first organisation | Owners |
| Plan | Included | [Team](/docs/cloud-plans) |
| Email domains | Optional | You verify your own first |
| Where people start | A button on the sign-in page | **Continue with single sign-on**, then their email |

You also need to be able to add an app at your identity provider. On your own server, `UBYSS_PUBLIC_URL` must be the address people really use, because the redirect addresses are built from it. [Put it online](/docs/put-it-online).

## On Ubyss Cloud: verify your domain

Many organisations share Ubyss Cloud, so yours has to show that an email domain is its own. Your provider can then sign in people on that domain, and nobody else can.

1. Open **Settings**, **Single sign-on**
2. Under **Add a domain**, enter the part of your email after the @, such as `example.com`
3. Where you manage the domain, add a **TXT** record with the name and value shown
4. Select **Check record**. A new record can take a while to appear

The name starts with `_ubyss`. Some domain providers add your domain to the end by themselves, so there you enter only `_ubyss`.

Keep the domain in the list while you use single sign-on. A domain belongs to one organisation at a time.

## Set up OpenID Connect

Use this for Keycloak, Authentik, Okta, Google Workspace, Microsoft Entra ID and others.

1. Open **Settings**, **Single sign-on**, and choose **OpenID Connect**
2. Copy the **Redirect URL** into a new web app at your provider
3. Fill in the form from that app

| Field | What to enter |
| --- | --- |
| Button name, or **Name** on Cloud | What people see after "Continue with" on your own server |
| Issuer | The provider's address, or its discovery address ending in `/.well-known/openid-configuration` |
| Client ID and secret | From the app you made. The secret is stored encrypted and never shown again |

4. Select **Save**. Ubyss checks that the provider answers
5. Select **Test sign-in** and sign in at the provider. You come back to see who it recognised
6. Select **Turn on**

On your own server the button now shows on the sign-in page. On Cloud, people choose **Continue with single sign-on** and enter their work email.

### Microsoft Entra ID

Entra doesn't mark emails as verified, so the test stops there. If the directory is your own company's, turn on **Trust its emails**, save and test again. Leave it off for a provider where people choose their own email.

## Set up SAML

1. Open **Settings**, **Single sign-on**, and choose **SAML**
2. Give your provider the two addresses shown

| Ubyss | Okta | Microsoft Entra ID |
| --- | --- | --- |
| Redirect URL | Single sign-on URL | Reply URL |
| Entity ID | Audience URI | Identifier |

If your provider can import a metadata file, open the **Entity ID** address to get it.

3. Add the provider's metadata, as an **Address** or as **XML**. Ubyss reads an address again every day, so a new certificate arrives by itself
4. Select **Save**, then **Test sign-in**, then **Turn on**

The provider must sign its assertion and send an email address. Ubyss looks for the common names, such as `email` and `mail`. If yours is different, enter it under **More options**, **Email attribute**.

| Option | What it does |
| --- | --- |
| Trust its emails | Matches people to the accounts they already have. On from the start |
| Start from its dashboard | Also accepts sign-ins that begin at the provider. Off from the start |

## Choose who can sign in

An account that already exists is matched by email. Anyone new needs an invite, unless you let their email domain join without one. They join as Viewers.

- **On your own server**, list the domains under **Join without an invite**. Don't list a public email service, or anyone with an address there could join
- **On Cloud**, tick **Join without an invite** to let in everyone on your verified domains. Each person takes a seat, and nobody joins when the seats are full

Set **Passwords and passkeys** to **Owners only** to make everyone else use single sign-on. It applies while single sign-on is on. Owners can always use a password, so a problem at the provider never locks you out.

On Cloud, signing in this way opens your organisation only. Someone who belongs to others signs in with a password or passkey to reach them, and changes those the same way. If the Team plan ends, single sign-on stops and passwords work for everyone again.

People who are signed in stay signed in when you change these settings. Someone removed at the provider must also be [removed in Ubyss](/docs/members).

## Google and GitHub buttons

These two are for servers you run yourself, and are set there. Create an OAuth app, register the redirect URL with `google` or `github` in it, then add the ID and secret to `.env`:

```text
https://ubyss.example.com/v1/auth/oidc/google/callback
```

```ini
UBYSS_GOOGLE_CLIENT_ID=…
UBYSS_GOOGLE_CLIENT_SECRET=…
```

For GitHub, use `UBYSS_GITHUB_CLIENT_ID` and `UBYSS_GITHUB_CLIENT_SECRET`.

## Keep the setup in files

To manage it with the rest of your own server, set the values in the [environment](/docs/settings-reference) and restart. They win over the app, and the screen shows them without letting anyone change them.

```ini
UBYSS_OIDC_ISSUER=https://login.example.com
UBYSS_OIDC_CLIENT_ID=…
UBYSS_OIDC_CLIENT_SECRET=…
UBYSS_OIDC_NAME=Company login
```

```ini
UBYSS_SAML_METADATA=https://login.example.com/metadata.xml
UBYSS_SAML_NAME=Company login
```

Signing requests and reading encrypted replies are only available this way.

## If it doesn't work

| Message | What to do |
| --- | --- |
| No OpenID Connect provider answered at this issuer | Open the address with `/.well-known/openid-configuration` at the end. The Ubyss server must be able to reach it |
| The provider does not mark this email as verified | See Microsoft Entra ID above |
| The provider sent no email address | Add the email to what the provider sends |
| The ID token is for another app | The client ID doesn't match the app at the provider |
| No matching TXT record yet | Check the record's name and value, then wait a little. Some changes take hours |
| This organisation has not verified the domain | An owner adds and verifies it in **Settings**, **Single sign-on** |
| No organisation uses single sign-on with this email's domain | Check the email. An owner may still have to turn it on |
| There is no invite for this email | Invite the person, or let their domain join |
| This sign-in link expired | Start again from the sign-in page. A sign-in must finish within 10 minutes |
| Use single sign-on | Passwords are for owners only here |
