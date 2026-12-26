---
title: "Use your own vault"
summary: "Read keys from Vault, AWS, Azure, Google and others"
group: "Host it yourself"
order: 808
look: crown
words: "secret store vault aws azure google infisical 1password rotate"
---

Ubyss can read keys from the vault you already use, so they are never copied into its database.

It works with HashiCorp Vault, AWS Secrets Manager, Azure Key Vault, Google Secret Manager, Infisical and 1Password Connect.

## Add a store

1. Open **Settings**, **Secret stores**
2. Choose the kind and give it a short name, such as `prod`
3. Fill in its address and sign-in
4. Choose who may use it: owners only, or editors too

## Use a secret

In any secret field of a connection, open **Saved** beside the field and pick the secret, or type its name:

```text
{{secret:prod.openai#api_key}}
```

`prod` is the store, `openai` the secret and `api_key` the field inside it.

## How it behaves

- Values stay in memory and are read again every 5 minutes, so a changed key is picked up by itself
- If the store is down, the last value is used and Ubyss tries again after 30 seconds
- A store that something still uses can't be deleted

The address must be HTTPS. For a vault on your private network, name its host in `UBYSS_SECRET_STORE_PRIVATE_HOSTS`.
