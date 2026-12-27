---
title: "API reference"
summary: "Every route, what it does and who may call it"
group: "Developers"
order: 701.5
look: computer
words: "api routes endpoints rest reference http"
---

These are the 249 routes a script or another system may need. The ones the app alone uses, such as its sign-in page, are left out. Read [Use the API](/docs/api-overview) first for signing in, errors and a full example.

- Send `Authorization: Bearer <token>` with every call that isn't open to anyone
- **Needs** names the permission a token must have. Workspace routes also check your role in that workspace
- The API says *task type* where the app says *workflow*

## Workspaces

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/workspaces` | List workspaces you can see | `workspace:read` |
| `POST /v1/workspaces` | Make a workspace: blank, from a template or from a package | `workspace:edit` |
| `GET /v1/workspaces/:id` | One workspace with its roles, workflows and budget | `workspace:read` |
| `PATCH /v1/workspaces/:id` | Change its name, description or avatar | `workspace:edit` |
| `DELETE /v1/workspaces/:id` | Delete a workspace | `workspace:edit` |
| `PATCH /v1/workspaces/:id/budget` | Change the limits. Raising them needs an owner | `workspace:edit` |
| `GET /v1/workspaces/:id/export` | Export the workspace, without secrets | `workspace:edit` |
| `PUT /v1/workspaces/:id/place` | File the workspace in a folder with tags | `workspace:edit` |
| `POST /v1/workspaces/compose` | Preview what the guided builder would make; creates nothing | `workspace:edit` |

## Workspace: workflows

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/workspaces/:id/assistant/draft` | Draft a workflow from a description. Nothing is saved | `workspace:edit` |
| `POST /v1/workspaces/:id/assistant/explain` | The editor assistant explains why a step of a task failed, with a corrected step when the cause is in the step | `workspace:edit` |
| `POST /v1/workspaces/:id/code/try` | Run a code step's code on sample data, in the task sandbox, without starting a task. Nothing is saved | `workspace:edit` |
| `POST /v1/workspaces/:id/field-options` | The choices of a select field that reads them from an API (`{ role, path, list?, value?, label?, contains? }`), loaded through the role's REST API connection | `workspace:read` |
| `POST /v1/workspaces/:id/task-types` | Add a workflow | `workspace:edit` |
| `PUT /v1/workspaces/:id/task-types/:key` | Replace a workflow and publish it at once | `workspace:edit` |
| `DELETE /v1/workspaces/:id/task-types/:key` | Delete a workflow | `workspace:edit` |
| `PUT /v1/workspaces/:id/task-types/:key/draft` | Save the editor's changes as a draft. Tasks keep running the published version; the draft keeps any problems that stop publishing it | `workspace:edit` |
| `DELETE /v1/workspaces/:id/task-types/:key/draft` | Throw the draft away. The published version stays as it is | `workspace:edit` |
| `GET /v1/workspaces/:id/task-types/:key/export` | A workflow as a file, with the roles its steps call: what Export downloads and Import reads | `workspace:read` |
| `PUT /v1/workspaces/:id/task-types/:key/mcp` | Offer a workflow as a tool at the workspace's MCP address, or stop offering it | `workspace:edit` |
| `PUT /v1/workspaces/:id/task-types/:key/place` | File a workflow in one folder with tags; it is not a new version | `workspace:edit` |
| `POST /v1/workspaces/:id/task-types/:key/publish` | Publish the draft as the next version, with an optional note. New tasks and triggers use it from then on | `workspace:edit` |
| `PUT /v1/workspaces/:id/task-types/:key/run-settings` | A workflow's limit on tasks running at once, which finished tasks keep their contents and for how long, and minutes saved per task | `workspace:edit` |
| `GET /v1/workspaces/:id/task-types/:key/sample` | Sample data for the editor: the brief, each step's input and output, from the workflow's latest task or from `runId` | `workspace:edit` |
| `GET /v1/workspaces/:id/task-types/:key/settings` | The settings a task can change for one run, found from the tools its steps call: fixed choices, and models a connection can list | `workspace:read` |
| `POST /v1/workspaces/:id/task-types/:key/settings/options` | The choices of one step setting, loaded from its connection (`{ step, arg }`) | `workspace:read` |
| `POST /v1/workspaces/:id/task-types/:key/test` | Test the draft: start a task from it, stopping after `until` when given; pinned outputs stand in for their steps | `workspace:edit` |
| `GET /v1/workspaces/:id/task-types/:key/versions` | Every published version of a workflow, newest first | `workspace:read` |
| `GET /v1/workspaces/:id/task-types/:key/versions/:version` | One published version in full, to compare or restore | `workspace:read` |
| `POST /v1/workspaces/:id/task-types/:key/versions/:version/restore` | Put an old version into the draft. Nothing live changes until the draft is published | `workspace:edit` |
| `POST /v1/workspaces/:id/task-types/gallery/:key` | Add a gallery template to a workspace; roles it calls that the workspace lacks are added unfilled | `workspace:edit` |
| `POST /v1/workspaces/:id/task-types/import` | Add a workflow from a file (`file`) or a public web address (`url`); roles it calls that the workspace lacks are added unfilled | `workspace:edit` |

## Workspace: starting and planning tasks

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/workspaces/:id/estimate` | What a task is likely to cost, step by step | `workspace:read` |
| `POST /v1/workspaces/:id/files` | Upload a file for a brief's file field: the raw bytes as the body, its type as Content-Type, ?name= its file name. At most 50 MB | `task:run` |
| `POST /v1/workspaces/:id/plan` | Plan a task's spend: expected cost per model step, the total at each effort, and the cheaper models or lower effort that fit a budget | `workspace:read` |
| `GET /v1/workspaces/:id/tasks` | Tasks in progress and the newest finished ones. Page back with `before` | `workspace:read` |
| `POST /v1/workspaces/:id/tasks` | Start a task: `{ taskTypeId, brief }` | `task:run` |
| `GET /v1/workspaces/:id/tasks/totals` | How many of a workspace's tasks started in the last `days` days (default 30) are done, waiting, running or stopped, and what they cost | `workspace:read` |

## Workspace: triggers

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/workspaces/:id/triggers` | List triggers | `workspace:read` |
| `POST /v1/workspaces/:id/triggers` | Add a trigger | `workspace:edit` |
| `PATCH /v1/workspaces/:id/triggers/:triggerId` | Change a trigger or turn it off | `workspace:edit` |
| `DELETE /v1/workspaces/:id/triggers/:triggerId` | Delete a trigger | `workspace:edit` |
| `GET /v1/workspaces/:id/triggers/:triggerId/address` | Reveal a webhook address and its signing credential to a workspace editor | `workspace:edit` |
| `GET /v1/workspaces/:id/triggers/:triggerId/events` | What arrived and what became of it, newest first | `workspace:read` |
| `POST /v1/workspaces/:id/triggers/:triggerId/events/:eventId/replay` | Start a task from a past event | `task:run` |
| `POST /v1/workspaces/:id/triggers/:triggerId/fire` | Set the trigger off now | `task:run` |
| `POST /v1/workspaces/:id/triggers/:triggerId/test` | Try the conditions and the brief on an event, without starting a task | `workspace:read` |

## Workspace: channels

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/workspaces/:id/channels` | List channels | `workspace:read` |
| `POST /v1/workspaces/:id/channels` | Add a channel | `workspace:edit` |
| `PATCH /v1/workspaces/:id/channels/:channelId` | Change a channel or turn it off | `workspace:edit` |
| `DELETE /v1/workspaces/:id/channels/:channelId` | Remove a channel | `workspace:edit` |
| `GET /v1/workspaces/:id/channels/:channelId/messages` | The channel's message log | `workspace:read` |
| `POST /v1/workspaces/:id/channels/:channelId/test` | Send a test message | `workspace:edit` |

## Workspace: evaluations

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/workspaces/:id/evals` | Evaluation datasets of a workspace, or of one workflow (?taskType=`<id>`), each with its latest run | `workspace:read` |
| `POST /v1/workspaces/:id/evals` | Create an evaluation dataset: { taskTypeId, name, scorer, rows: [`{ brief, expected }`] } | `workspace:edit` |
| `GET /v1/workspaces/:id/evals/:evalId` | One evaluation dataset with its rows | `workspace:read` |
| `PUT /v1/workspaces/:id/evals/:evalId` | Replace an evaluation dataset's name, scorer and rows | `workspace:edit` |
| `DELETE /v1/workspaces/:id/evals/:evalId` | Delete an evaluation dataset and its runs | `workspace:edit` |
| `GET /v1/workspaces/:id/evals/:evalId/runs` | The latest runs of a dataset, with each row's score, newest first | `workspace:read` |
| `POST /v1/workspaces/:id/evals/:evalId/runs` | Run every row of a dataset as a task: `{ target: "saved" or "draft" }`. Rows are scored as their tasks end | `task:run` |

## Workspace: roles, people and rules

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/workspaces/:id/members` | People and their roles here | `workspace:read` |
| `PUT /v1/workspaces/:id/members/:userId` | Give someone another role here | `member:manage` |
| `PUT /v1/workspaces/:id/permission-decider` | Choose who answers "Ask first" rules in a workspace: a model role with criteria, or null for people | `workspace:edit` |
| `GET /v1/workspaces/:id/policies` | The workspace's rules | `workspace:read` |
| `PUT /v1/workspaces/:id/policies` | Set a rule: `{ connectionId, tool, effect }` | `workspace:edit` |
| `POST /v1/workspaces/:id/roles` | Add a role | `workspace:edit` |
| `PUT /v1/workspaces/:id/roles/:roleKey` | Fill a role with a connection and model | `workspace:edit` |
| `PATCH /v1/workspaces/:id/roles/:roleKey` | Change a role's name or instructions | `workspace:edit` |
| `DELETE /v1/workspaces/:id/roles/:roleKey` | Delete a role | `workspace:edit` |
| `PUT /v1/workspaces/:id/separate-approvals` | Turn on or off the rule that someone other than the person who started a task approves it: `{ enabled }` | `workspace:edit` |

## Workspace: data and storage

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/workspaces/:id/collections` | The vector collections of a workspace, with how many documents and chunks each holds | `workspace:read` |
| `GET /v1/workspaces/:id/links` | Every public link in a workspace that still works, newest first, with how often each was opened | `workspace:read` |
| `PUT /v1/workspaces/:id/public-links` | Allow or stop public links in a workspace. Turning them off revokes every link it has | `workspace:edit` |
| `GET /v1/workspaces/:id/storage` | A workspace's file storage: bytes used and its limit, where new files go (the server or a storage connection), and space left on that account | `workspace:read` |
| `PUT /v1/workspaces/:id/storage` | Send a workspace's new files to a storage connection (connectionId), or back to the server (null). Ubyss writes, reads and deletes a test file first. Files already kept stay where they are | `workspace:edit` |
| `PUT /v1/workspaces/:id/storage/limit` | Set a workspace's storage limit in bytes (1 MB to 1 TB), or null for the server's default. Organisation admins only | `org:manage` |
| `GET /v1/workspaces/:id/store/:table` | Read the records in one workspace table | `workspace:edit` |
| `POST /v1/workspaces/:id/store/:table` | Write or delete a workspace record | `workspace:edit` |
| `GET /v1/workspaces/:id/variables` | A workspace's variables, then the organisation's ones it can read; secrets come back without their value | `workspace:edit` |
| `PUT /v1/workspaces/:id/variables/:key` | Add or change a workspace variable; it wins over an organisation variable of the same name in this workspace | `workspace:edit` |
| `DELETE /v1/workspaces/:id/variables/:key` | Remove a workspace variable | `workspace:edit` |

## Tasks

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/tasks` | What is running now, in every workspace you can see | `workspace:read` |
| `GET /v1/tasks/:id` | One task with its steps, output, files and cost | `workspace:read` |
| `POST /v1/tasks/:id/cancel` | Stop a task and everything under it | `task:run` |
| `POST /v1/tasks/:id/resume` | Resume a failed or cancelled task where it stopped: finished steps keep their results, the rest runs again | `task:run` |
| `PUT /v1/tasks/:id/steps/:stepId/rating` | Save or replace your quality rating for a completed text step | `task:run` |
| `GET /v1/tasks/:id/trace` | One trace for the whole tree the task belongs to: sub-tasks and every outside system (MESH-009) | `workspace:read` |
| `POST /v1/tasks/:id/waits/:stepId` | Release a webhook wait once using the task and step attempt IDs | `task:run` |

## Approvals

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/approvals/:id` | Approve, reject or ask for changes: `{ decision, note }`. The decision is `approve`, `reject` or `changes` | `approval:decide` |

## Inbox

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/inbox` | Your inbox, newest first. Without `limit`: open items and the last week. With `limit`: one page of a view (needs, done, problems, attention) from `before` | Signed in |
| `POST /v1/inbox/:id/read` | Mark one item as read | Signed in |
| `GET /v1/inbox/counts` | How many items each inbox view holds, over all time, optionally in one workspace | Signed in |
| `POST /v1/inbox/read-all` | Marks every unread result, problem and budget note read (approvals and questions stay until answered) | Signed in |

## Files

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/files/:id` | Download a file | `workspace:read` |
| `GET /v1/files/:id/links` | The public links to one file that still work | `workspace:read` |
| `POST /v1/files/:id/links` | Make a public link to a task file: anyone with the address can open it until it ends (expiresIn 1h, 1d, 7d or 30d) or is revoked. The workspace must allow public links | `task:run` |

## Connections

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/connections` | List connections you can see | `connection:read` |
| `POST /v1/connections` | Add a connection | `connection:manage` |
| `GET /v1/connections/:id` | One connection, without its secrets | `connection:read` |
| `PATCH /v1/connections/:id` | Change a connection's values, name, prices or `callsPerMinute` | `connection:manage` |
| `DELETE /v1/connections/:id` | Delete a connection | `connection:manage` |
| `POST /v1/connections/:id/disable` | Turn a connection off | `connection:manage` |
| `POST /v1/connections/:id/enable` | Turn it on again | `connection:manage` |
| `GET /v1/connections/:id/models` | The models it offers | `connection:read` |
| `POST /v1/connections/:id/oauth` | OAuth sign-in for a connection: the app opens the address in a window; the service sends the person back here | `connection:manage` |
| `GET /v1/connections/:id/sharing` | Who may use and change a connection: everyone in the organisation, or the people and workspaces it is shared with | `connection:read` |
| `PUT /v1/connections/:id/sharing` | Open a connection to the organisation, or restrict it to people and workspaces, to use or to edit | `connection:manage` |
| `GET /v1/connections/:id/skills` | The skills its agent offers | `connection:read` |
| `GET /v1/connections/:id/sources` | The knowledge sources it can search | `connection:read` |
| `POST /v1/connections/:id/test` | Check that it answers | `connection:manage` |
| `GET /v1/connections/:id/tools` | The tools it offers | `connection:read` |
| `POST /v1/connections/:id/tools/:tool/options` | Live choices for a tool's typed field, given the values chosen so far: `{ field, values }` | `connection:read` |
| `GET /v1/connections/:id/workflows` | The outside workflows it can run | `connection:read` |

## Search

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/search` | Search tasks (title, brief and result) and workflows across every workspace you can see, best match first | `workspace:read` |

## Insights

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/insights/map` | Which workspaces called which connections | `workspace:read` |
| `GET /v1/insights/map/tasks` | The tasks behind one line of the map | `workspace:read` |
| `GET /v1/insights/task-types` | Runs, failure rate, run time and time saved per workflow over 7, 30 or 90 days | `workspace:read` |
| `GET /v1/insights/usage` | Spend and reliability for a period, such as `?days=30` | `workspace:read` |

## Access tokens

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/tokens` | List your access tokens | Signed in |
| `POST /v1/tokens` | Make an access token. Its value is shown once | Signed in |
| `DELETE /v1/tokens/:id` | Revoke a token | Signed in |

## Approving an agent

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/device/:code` | What a code from an agent asks to do, for the approval page | Signed in |
| `POST /v1/device/:code` | Allow a code from an agent (with the scopes kept) or turn it down. Only from a signed-in browser | Signed in |

## Channel connections

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/channel-connections/:connectionId` | A chat connection: how it receives and who is linked. Any member may link themselves; only managers see the webhook address | Signed in |
| `DELETE /v1/channel-connections/:connectionId/link` | Unlink your chat account | Signed in |
| `POST /v1/channel-connections/:connectionId/link-code` | Get a one-time code that links your chat account | Signed in |
| `POST /v1/channel-connections/:connectionId/register` | Register the chat service's webhook | `connection:manage` |

## Dictation

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/speech/local` | Whether on-device speech (Whisper Small) is on this server, its size, and a download in progress | `connection:read` |
| `POST /v1/speech/local` | Download on-device speech into the server's data folder (owners; needs internet, about 250 MB). Answers at once; read progress from GET | `org:manage` |
| `DELETE /v1/speech/local` | Stop a download and delete the downloaded on-device speech model (owners) | `org:manage` |
| `GET /v1/speech/models` | The speech models you can use | `connection:read` |
| `POST /v1/speech/transcribe` | Turn a recording into text | `connection:read` |

## Event sources

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/trigger-sources` | Connections that send events, and pointing one at Ubyss | Signed in |
| `POST /v1/trigger-sources/:connectionId/register` | Register the source's webhook | `connection:manage` |

## Feedback

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/feedback` | Feedback and errors, newest first; open ones unless all=true. kind is feedback or errors | `org:manage` |
| `POST /v1/feedback` | Send feedback from the app; owners read it in Settings | Signed in |
| `PATCH /v1/feedback/:feedbackId` | Mark feedback or an error as dealt with, or open again | `org:manage` |
| `POST /v1/feedback/errors` | An error the app caught in the browser. Repeats of one error count on one entry | Signed in |

## Git

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/git/pull` | Bring the branch's workspaces and workflows into this instance | `org:manage` |
| `POST /v1/git/push` | Commit this instance's workspaces and workflows and push them to the branch | `org:manage` |
| `GET /v1/git/settings` | The Git repository the organisation's workspaces are kept in, and whether this instance is read-only | `org:manage` |
| `PUT /v1/git/settings` | Set the repository, branch, token, author, and whether workflows here change only through Git | `org:manage` |
| `GET /v1/git/status` | What pushing and pulling would change, and files changed on both sides | `org:manage` |

## Hosted chats

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/chats/:token` | A chat's title and greeting, by its address | Anyone |
| `POST /v1/chats/:token/sessions` | Start a conversation in a chat: returns its id and a secret, shown once | Anyone |
| `GET /v1/chats/:token/sessions/:sessionId/messages` | A conversation's messages, with replies filled in as their tasks finish | Anyone |
| `POST /v1/chats/:token/sessions/:sessionId/messages` | Write in a conversation: `{ text }`. The reply arrives later, pending until then | Anyone |
| `GET /v1/chats/:token/sessions/:sessionId/stream` | Follow a conversation as server-sent events: a "messages" event on each change, "idle" once no reply is pending | Anyone |

## Hosted forms

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/forms/:token` | A hosted form: its title, intro and fields. The address is the permission | Anyone |
| `POST /v1/forms/:token` | Send a hosted form's answers; a task starts from them. Answers are checked like any brief | Anyone |
| `POST /v1/forms/:token/files` | A file for a hosted form's file field: the raw bytes as the body, its type as Content-Type, ?name= its file name | Anyone |

## Incoming webhooks

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/hooks/channels/:connectionId/:token` | Where Slack, Telegram and email services deliver messages | Anyone |
| `POST /v1/hooks/events/:connectionId/:token` | What another system sends to start event triggers (GitHub, a signed webhook). Same rules: raw body, the module checks the sender's signature, and the events are kept before anything starts | Anyone |
| `POST /v1/hooks/runs/:token` | Where an outside automation posts its result | Anyone |
| `POST /v1/hooks/triggers/:token` | Set off a webhook trigger. It also answers GET, PUT, PATCH and DELETE when the trigger is set to them | Anyone |

## Inside a task

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/gateway/call` | Call a tool or knowledge role from inside a task. Needs the task's own key | Anyone |
| `GET /v1/gateway/context` | The brief, finished steps and money left, for an agent inside a task. Needs the task's own key | Anyone |

## Local Bridge

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/bridge/claim` | Entering a device's code: any signed-in member may pair their own computer | Signed in |
| `GET /v1/bridge/connect` | The Local Bridge's live connection | Anyone |
| `GET /v1/bridge/package` | Whether this server offers the bridge, and from where | Signed in |
| `POST /v1/bridge/pairings` | Start pairing a computer. The Local Bridge calls this | Anyone |
| `GET /v1/bridge/pairings/:id` | Whether a pairing was accepted | Anyone |
| `POST /v1/bridge/pairings/:id/confirm` | Finish a pairing with the computer's key | Anyone |
| `GET /v1/bridge/ubyss-bridge.tgz` | Download the Local Bridge | Anyone |

## Log streams

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/log-streams` | The organisation's log streams: where its audit trail and task outcomes are sent | `org:manage` |
| `POST /v1/log-streams` | Add a log stream: a webhook, a syslog server or a Sentry project. It sends what happens from now on | `org:manage` |
| `PATCH /v1/log-streams/:id` | Change a log stream: its name, what it sends, where, its secret, or turn it off | `org:manage` |
| `DELETE /v1/log-streams/:id` | Delete a log stream and its secret | `org:manage` |
| `POST /v1/log-streams/:id/test` | Send one test event to a log stream now, and say whether it arrived | `org:manage` |

## Model prices

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/model-catalog` | Search the model catalog: prices per 1M tokens, context and output limits, and abilities, from LiteLLM and OpenRouter | `connection:read` |
| `POST /v1/model-catalog/refresh` | Refresh the model catalog's prices now instead of waiting for the daily refresh | `org:manage` |

## Module marketplace

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/marketplace` | The marketplace's reviewed modules, from its signed list, with what is installed here | `connection:read` |
| `POST /v1/marketplace/:publisher/:name/inspect` | What a listed module declares, fetched and checked against its pinned hash. Installs nothing | `org:manage` |
| `POST /v1/marketplace/:publisher/:name/install` | Install a listed module: its hash and manifest must match the signed list | `org:manage` |

## Modules

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/modules` | The modules this server has | Signed in |
| `POST /v1/modules/inspect` | Shows what the file declares. Installs nothing | `org:manage` |
| `POST /v1/modules/install` | Install an uploaded module | `org:manage` |
| `GET /v1/modules/uploads` | Modules that owners uploaded | `connection:read` |
| `DELETE /v1/modules/uploads/:publisher/:name` | Remove an uploaded module | `org:manage` |

## Ollama on this computer

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/local/ollama` | Whether Ollama is installed and running here | `connection:manage` |
| `POST /v1/local/ollama/start` | Start Ollama here | `connection:manage` |

## Organisation

| Route | What it does | Needs |
| --- | --- | --- |
| `PUT /v1/org/currency` | Set the organisation's currency. `rate` (units per dollar) replaces the published one from this month on; null goes back to it | `org:manage` |
| `GET /v1/org/invites` | Open invitations | `member:manage` |
| `POST /v1/org/invites` | Invite someone | `member:manage` |
| `DELETE /v1/org/invites/:id` | Withdraw an invitation | `member:manage` |
| `GET /v1/org/members` | List members | Signed in |
| `PATCH /v1/org/members/:userId` | Change someone's role | `member:manage` |
| `DELETE /v1/org/members/:userId` | Remove someone | `member:manage` |
| `POST /v1/org/members/:userId/password-reset` | A link a member can use once to choose a new password, for an owner to hand over (no email needed) | `member:manage` |
| `GET /v1/org/operations` | Inspect production task outcomes and issues for the current organisation | `org:manage` |
| `GET /v1/org/policies` | The organisation's rules | `connection:read` |
| `PUT /v1/org/policies` | Set a rule for the whole organisation | `org:manage` |
| `GET /v1/org/run-limit` | The organisation's limit on tasks running at once, with how many run and wait now | Signed in |
| `PUT /v1/org/run-limit` | Set the organisation's limit on tasks running at once; null removes it. Tasks over it wait in the queue | `org:manage` |
| `GET /v1/org/sso` | How single sign-on is set up (owners): of the whole server when you run it yourself, of your organisation on Ubyss Cloud | `org:manage` |
| `PATCH /v1/org/sso/:kind` | Turn a saved single sign-on setup on or off (browser only) | `org:manage` |
| `DELETE /v1/org/sso/:kind` | Remove a single sign-on setup (browser only) | `org:manage` |
| `POST /v1/org/sso/:kind/test` | The provider's address for a test sign-in; the result shows in the settings and nobody is signed in (browser only) | `org:manage` |
| `POST /v1/org/sso/domains` | Say that an email domain is your organisation's, on Ubyss Cloud; the answer holds the DNS record that proves it (browser only) | `org:manage` |
| `DELETE /v1/org/sso/domains/:domain` | Remove an email domain, on Ubyss Cloud: people on it can no longer use single sign-on (browser only) | `org:manage` |
| `POST /v1/org/sso/domains/:domain/verify` | Look for the domain's DNS record now, on Ubyss Cloud (browser only) | `org:manage` |
| `PUT /v1/org/sso/oidc` | Save the OpenID Connect provider: issuer, client ID and secret. It stays off until turned on (browser only) | `org:manage` |
| `PUT /v1/org/sso/policy` | Which email domains join without an invite, and who may still use a password (browser only) | `org:manage` |
| `PUT /v1/org/sso/saml` | Save the SAML identity provider: its metadata address or XML. It stays off until turned on (browser only) | `org:manage` |

## Paired computers

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/devices` | List paired computers | Signed in |
| `DELETE /v1/devices/:id` | Remove a paired computer | Signed in |

## Phones

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/phones` | How phones reach this Ubyss: directly at its https address, or through remote access on this computer | Signed in |
| `POST /v1/phones/pairings` | Make a code that pairs one phone as you. It works once, for ten minutes, and gives the phone its own access token | Signed in |
| `PUT /v1/phones/remote` | Turn remote access on or off for this computer. Off drops every phone connection at once; pairings are kept | `org:manage` |

## Questions by link

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/asks/:token` | A question from an ask step, by its link. The link is the permission | Anyone |
| `POST /v1/asks/:token` | Answer a question from an ask step: `{ answer }` in words or a choice, or `{ answers }` for fields. Works once | Anyone |

## Saved credentials

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/credentials` | Saved credentials of the organisation: names, kinds, where they may be sent and which connections use them. Never their values | `connection:read` |
| `POST /v1/credentials` | Save a credential: `{ name, kind: keyorbasicorheaderoroauth-app, service?, values, allowedHosts? }`. Secret parts are encrypted | `connection:manage` |
| `GET /v1/credentials/:id` | One saved credential, without its secret values | `connection:read` |
| `PATCH /v1/credentials/:id` | Rename, rotate (only the parts given change) or limit where a credential may be sent. Connections using it pick it up at once | `connection:manage` |
| `DELETE /v1/credentials/:id` | Delete a saved credential. Refused while a connection uses it | `connection:manage` |

## Secret stores

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/secret-stores` | Outside secret stores the organisation reads keys from; editors see them to point connections at them | `connection:manage` |
| `POST /v1/secret-stores` | Add a secret store: HashiCorp Vault, AWS Secrets Manager, Azure Key Vault, Google Cloud Secret Manager, Infisical or 1Password Connect | `org:manage` |
| `PATCH /v1/secret-stores/:id` | Change a secret store's name, settings or sign-in secret | `org:manage` |
| `DELETE /v1/secret-stores/:id` | Delete a secret store that nothing reads from | `org:manage` |
| `POST /v1/secret-stores/:id/names` | Sign in to a secret store and list the names it holds: tests the settings and fills the picker | `connection:manage` |

## Signing in

| Route | What it does | Needs |
| --- | --- | --- |
| `POST /v1/auth/device` | An agent (such as the Ubyss plugin) asks to connect; a person approves the code it shows on /connect | Anyone |
| `POST /v1/auth/device/token` | The agent asks whether its code was approved; the token is given once. status is pending, slow_down, denied, expired or approved. A phone that scanned its pairing code asks the same way, and may add its name | Anyone |
| `GET /v1/auth/embed` | Sign in a person a product that embeds Ubyss vouches for: ?token= (a JWT signed with `UBYSS_EMBED_SECRET`) and ?to= (a path) | Anyone |
| `POST /v1/auth/embed` | The same embedded sign-in as a form POST with token and to, so the token stays out of addresses and logs | Anyone |
| `GET /v1/auth/saml/metadata` | The metadata to give a SAML identity provider | Anyone |

## Variables

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/variables` | The organisation's variables, read in workflows as {`{vars.key}`}; secrets come back without their value | `workspace:edit` |
| `PUT /v1/variables/:key` | Add or change an organisation variable. An empty value keeps a secret's sealed value | `org:manage` |
| `DELETE /v1/variables/:key` | Remove an organisation variable; workflows that read it are refused when next saved | `org:manage` |

## Workflows as MCP tools

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/mcp/:id` | MCP has no stream to open here: every answer comes back on its POST | Anyone |
| `POST /v1/mcp/:id` | MCP (Streamable HTTP, stateless): the workspace's offered workflows as tools. Send an access token as a bearer | Signed in |
| `POST /v1/mcp/:id/:key` | MCP for one workflow: only that tool, and get_task | Signed in |

## Your account

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/currency` | The currency you and your organisation see money in, and the rate used. Amounts in the API stay in US dollars | Signed in |
| `GET /v1/me` | Who you are and what you may do | Signed in |
| `PATCH /v1/me` | Change your name or preferences | Signed in |
| `GET /v1/me/notifications` | Your notification settings | Signed in |
| `PATCH /v1/me/notifications` | Change them | Signed in |
| `POST /v1/me/notifications/test` | Send yourself a test | Signed in |
| `PUT /v1/me/notifications/workspaces/:id` | Choose what one workspace tells you about | `workspace:read` |

## Everything else

| Route | What it does | Needs |
| --- | --- | --- |
| `GET /v1/audit` | Who did what across the organisation | `org:manage` |
| `GET /v1/brand` | The name, logo and accent this server shows, before anyone signs in | Anyone |
| `GET /v1/call-targets` | The connections a role can be filled with | `workspace:read` |
| `GET /v1/health` | Health: answers 503 when the database does not, so a load balancer stops sending work here | Anyone |
| `DELETE /v1/links/:id` | Revoke a public link: it stops working at once | `task:run` |
| `GET /v1/live` | Check that the process responds without depending on PostgreSQL | Anyone |
| `GET /v1/ready` | Check that the process can reach the migrated database | Anyone |
| `GET /v1/realtime` | Changes as they happen, as server-sent events | Signed in |
| `GET /v1/schedules/upcoming` | The next tasks that schedules will start, soonest first, across every workspace you can see (limit 1 to 20, default 5) | `workspace:read` |
| `GET /v1/security/check` | The security check: risky connections, open webhooks, wide tokens, unused credentials and the server's settings | `org:manage` |
| `GET /v1/task-type-gallery` | The template gallery: workflow files shipped with the server, to add to a workspace in one click | `workspace:read` |
| `GET /v1/templates` | Workspace templates | Signed in |
