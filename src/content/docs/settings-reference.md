---
title: "Settings reference"
summary: "Every environment variable"
group: "Host it yourself"
order: 810
look: computer
words: "environment variable env configuration reference UBYSS"
---

Set these on the server and restart it. [How to change a setting](/docs/install-options#change-a-setting) explains where they go. Most people need only the first table.

> **With Docker**, `compose.yaml` passes on only the settings listed in it. Add any other in a `compose.override.yaml`. If a setting seems to do nothing, this is usually why.

## Basics

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_PUBLIC_URL` | `http://localhost:8787` | The address people use. Links and sign-in callbacks are built from it |
| `UBYSS_DOMAIN` | None | The domain for `compose.hosted.yaml`, without `https://` |
| `POSTGRES_PASSWORD` | `conclave` | The database password in Docker. Change it before the first start |
| `UBYSS_SMTP_URL` | None | Mail server, such as `smtps://user:pass@host:465` |
| `UBYSS_MAIL_FROM` | None | The sender of emails |
| `UBYSS_SETUP_CODE` | Random | The code for creating the owner account |
| `HOST`, `PORT` | `127.0.0.1`, `8787` | Where the server listens, with Node |

## Data and files

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_DATABASE_URL` | `pglite:./data/pglite` | The database, or `postgres://…` |
| `UBYSS_DATA_DIR` | `./data` | Where the built-in database and master key live |
| `UBYSS_MASTER_KEY` | Made for you | 32 bytes in base64. Without it, saved secrets can't be read |
| `UBYSS_FILES` | `db` | Where files go: `db`, `disk` or `s3` |
| `UBYSS_FILES_DIR` | In the data folder | The folder for `disk` |
| `UBYSS_S3_BUCKET` | None | The bucket for `s3` |
| `UBYSS_S3_ENDPOINT` | None | The address of an S3-compatible service |
| `UBYSS_S3_REGION` | `us-east-1` | Its region |
| `UBYSS_S3_ACCESS_KEY_ID`, `UBYSS_S3_SECRET_ACCESS_KEY` | None | Its keys |
| `UBYSS_S3_PATH_STYLE` | `true` in Docker | Puts the bucket in the path |
| `UBYSS_S3_PREFIX` | None | A folder inside the bucket |
| `UBYSS_WORKSPACE_STORAGE_MB` | `200` | Space for each workspace |
| `UBYSS_RUN_RETENTION_DAYS` | Kept | Removes the contents of finished tasks after this many days |
| `UBYSS_KNOWLEDGE_DIR` | In the data folder | The one folder that notes connections may read |

## Backups

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_BACKUP_AT` | `03:15` | Time of the daily backup, in UTC |
| `UBYSS_BACKUP_KEEP_DAYS` | `14` | How many days to keep |
| `UBYSS_BACKUP_REPOSITORY` | None | The off-site bucket, for `compose.recovery.yaml` |
| `UBYSS_BACKUP_PASSWORD` | None | Encrypts the off-site copies |
| `UBYSS_BACKUP_REGION`, `UBYSS_BACKUP_ACCESS_KEY_ID`, `UBYSS_BACKUP_SECRET_ACCESS_KEY` | None | The off-site bucket's region and keys |

## Signing in

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_GOOGLE_CLIENT_ID`, `UBYSS_GOOGLE_CLIENT_SECRET` | None | Sign in with Google |
| `UBYSS_GITHUB_CLIENT_ID`, `UBYSS_GITHUB_CLIENT_SECRET` | None | Sign in with GitHub |
| `UBYSS_OIDC_ISSUER`, `UBYSS_OIDC_CLIENT_ID`, `UBYSS_OIDC_CLIENT_SECRET`, `UBYSS_OIDC_NAME` | None | Any OpenID Connect provider |
| `UBYSS_SAML_METADATA` | None | Turns on SAML. An address, a file or the XML |
| `UBYSS_SAML_NAME` | `single sign-on` | The words on the button |
| `UBYSS_SAML_SSO_URL`, `UBYSS_SAML_IDP_CERT`, `UBYSS_SAML_IDP_ENTITY_ID` | From the metadata | Set these when you have no metadata |
| `UBYSS_SAML_SP_KEY`, `UBYSS_SAML_SP_CERT` | None | Sign requests and accept encrypted replies |
| `UBYSS_SAML_ENTITY_ID` | The metadata address | The name your provider knows this server by |
| `UBYSS_SAML_IDP_INITIATED` | `false` | Accept sign-ins started at the provider |
| `UBYSS_SAML_TRUST_EMAIL` | `true` | Link to an existing account by email |
| `UBYSS_SAML_EMAIL_ATTRIBUTE` | Common names | The attribute that holds the email |
| `UBYSS_SIGNUP_DOMAINS` | None | Email domains whose people may join as Viewers without an invite |
| `UBYSS_WEBAUTHN_ORIGINS` | None | More addresses where passkeys work |

## Agents, models and modules

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_CLI_AGENTS` | None | Command-line agents the server may run: `claude-code`, `codex`, or `*` for any command |
| `UBYSS_MODULES_DIR` | In the data folder | Modules installed at start |
| `UBYSS_MODULES` | None | More modules, by package name or path |
| `UBYSS_MODULE_UPLOADS` | Off | `on` lets owners upload modules |
| `UBYSS_SIDECARS` | None | Commands that sidecar connections may start |
| `UBYSS_MARKETPLACE_URL`, `UBYSS_MARKETPLACE_KEYS` | None | A signed list of modules, and the keys you trust |
| `UBYSS_MCP_REGISTRY` | On | `off` hides the public directory of MCP servers |
| `UBYSS_EXCHANGE_RATES` | On | `off` never reads exchange rates from the European Central Bank. [Owners can enter their own](/docs/budgets#your-currency) |
| `UBYSS_LOCAL_MODELS` | On | `off` turns the built-in engine off |
| `UBYSS_LOCAL_CONCURRENCY` | 1, or 2 with a GPU | Local calls at once |
| `UBYSS_MODEL_DIRS` | None | More folders to look for models in |
| `UBYSS_MODELS_QUOTA_GB` | `200` | Space for downloaded models |
| `UBYSS_SPEECH_URL`, `UBYSS_SPEECH_MODEL` | None | Your own speech service for dictation |
| `UBYSS_FFMPEG` | Found by itself | Where ffmpeg is, for video steps |
| `UBYSS_GMAIL_CLIENT_ID`, `UBYSS_GMAIL_CLIENT_SECRET` | None | The Google app that Gmail connections use |

## Network and safety

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_BEHIND_PROXY` | Off | Trust one proxy in front of Ubyss, or the number you give |
| `UBYSS_PRIVATE_EGRESS` | `all` | Private hosts that connections may reach: `all`, `none` or a list |
| `UBYSS_SECRET_STORE_PRIVATE_HOSTS` | None | Private hosts where a vault may be |
| `UBYSS_LOG_STREAM_PRIVATE_HOSTS` | None | Private hosts that log streams may use |
| `UBYSS_SECRET_STORE_REFRESH` | `300` | Seconds before a vault's value is read again |

## Scaling and monitoring

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_ROLE` | `all` | `all`, `api` or `worker` |
| `UBYSS_WORKER_CONCURRENCY` | `8` | Tasks one process moves forward at once |
| `UBYSS_API_REPLICAS`, `UBYSS_WORKERS` | `2`, `2` | How many of each `compose.scale.yaml` starts |
| `UBYSS_METRICS_TOKEN` | Off | Turns on `/metrics` |
| `UBYSS_MONITOR_PORT` | `9090` | Prometheus' port |
| `UBYSS_ALERT_WEBHOOK` | None | Where alerts are sent |
| `UBYSS_OTLP_ENDPOINT`, `UBYSS_OTLP_HEADERS` | Off | An OpenTelemetry collector for traces |

## Phones, brand and embedding

| Variable | Default | What it does |
| --- | --- | --- |
| `UBYSS_REMOTE_PORT` | `8788` | The port for phones on your network |
| `UBYSS_REMOTE_HOSTS` | Found by itself | The addresses phones are given |
| `UBYSS_RELAY_URL` | None | The Ubyss whose relay phones use |
| `UBYSS_RELAY` | Off | `on` lets this server pass phones through |
| `UBYSS_VAPID_SUBJECT` | The public address | The contact for browser push |
| `UBYSS_BRAND_NAME`, `UBYSS_BRAND_LOGO`, `UBYSS_BRAND_ACCENT` | Ubyss | Your name, logo and colour |
| `UBYSS_BRAND_POWERED_BY` | On | `off` hides the line under the sign-in form |
| `UBYSS_EMBED_ORIGINS` | None | Sites that may show Ubyss in a frame |
| `UBYSS_EMBED_SECRET` | Off | Signs people in from your product |
