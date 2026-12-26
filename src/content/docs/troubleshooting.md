---
title: "Fix a problem"
summary: "What common messages mean and what to try"
group: "Help"
order: 901
look: puppy
words: "error problem help fix failed not working troubleshoot debug refused"
---

Start with the message in the task or on the connection. Ubyss writes it in plain words.

## A task failed

| Message | What to try |
| --- | --- |
| The key or sign-in was refused | Open the connection and enter the key again, or sign in again |
| The spending limit was reached | Raise the budget, or make the task cheaper. It can also be the limit at your provider |
| Too many requests right now | Wait, or set a **Workflow rate limit** on the connection |
| It took too long to answer | Raise the step's time limit, or ask for less at once |
| Can't reach the service | Check that it's running and that the address is right from the server |
| The service is having trouble | It's their side. Try again later, or add an *On failure* path to a second one |
| That address doesn't exist | Check the path of an HTTP request, and the model's name |
| Got an answer it couldn't read | For JSON, add a schema or use a stronger model |
| Not enough memory to run this model | Choose a smaller local model, or unload another |

After fixing the cause, choose **Resume where it stopped**. Finished steps aren't paid for again.

## A task doesn't move

- **Queued:** a limit on tasks at once is reached. See **Run settings** and **Settings**, **Operations**
- **Waiting:** it needs a person, an agent or a time. Open it to see which
- **Running for a long time:** open the step. An outside agent may still be working

## A task doesn't start

- The month's budget is used up
- The workflow uses something a rule sets to *Never*
- A role has no connection. Fill it on the **Team** tab
- Your role is Viewer

## A connection fails its test

- **Ollama isn't running:** start it. From Docker, use `http://host.docker.internal:11434`
- **Can't reach `localhost`:** inside Docker, `localhost` is the container itself. Use `host.docker.internal`
- **The secure connection wasn't trusted:** the other server's certificate has a problem. Fix it there

## A trigger doesn't start anything

1. Open **Show events** in its menu
2. If there is no event, the sender never reached Ubyss. Check the address, and that it's public
3. If there is one, read the result beside it

If the person who made the trigger can no longer run tasks there, someone else has to make it again.

## Signing in

- **No setup code:** run `docker compose logs ubyss`. It's shown only until the owner account exists
- **Lost your second factor:** use a recovery code
- **No reset email:** the server may have no email. Ask an owner for a reset link
- **A passkey stopped working:** the server's address has changed. Sign in another way and add it again

## The app won't open

```sh
docker compose ps
```

```sh
docker compose logs --tail 100 ubyss
```

- If the port is in use, stop the other program, or change `8787:8787` in the Compose file to `8790:8787`
- If a container keeps restarting, check that Docker has enough memory
- If the database refuses the password, `.env` changed after the first start. Put the old password back

## Ask for help

Choose **Send feedback** in the app. It goes to your own organisation's owners. For a problem in Ubyss itself, send the version, what you did and the message, and leave out keys and private text.
