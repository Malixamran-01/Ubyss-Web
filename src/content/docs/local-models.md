---
title: "Run models on your own computer"
summary: "The built-in engine, on your server or through Ubyss Cloud"
group: "Connections"
order: 403
look: dino
words: "local gpu ollama lm studio gguf llama llama.cpp private offline cuda metal vulkan cloud bridge desktop"
---

Local models cost nothing per call. Ubyss has its own engine for them, built on llama.cpp, so you don't need Ollama or LM Studio. If you already use one of those, it can go through them instead.

## Which way is yours?

| You use | Where the model runs | What to do |
| --- | --- | --- |
| Your own Ubyss server | On the server | [Add Local models](#on-your-own-server) |
| Ubyss Cloud, or a server somewhere else | On your computer | [Connect your computer](#from-ubyss-cloud) |
| The phone app | On the server or your computer. Phones don't run models | Either of the two above |

## On your own server

1. Open **Connections** and add **Local models**
2. Pick a suggested model, or one already on the computer. Ubyss finds files from Ollama, LM Studio, Hugging Face, Jan and GPT4All
3. Wait for the download. It can be paused and resumed, and it's checked before use
4. Choose the model for a role in your workspace

Suggestions are checked against your memory and graphics card. If a model won't fit, Ubyss says why.

## From Ubyss Cloud

Your computer connects out to Ubyss and runs the model there. Nothing on it needs to be reachable from outside. This works on every plan, and with any Ubyss server you can reach.

> **What travels:** the prompt and the answer pass through Ubyss Cloud, because the task runs there. No model provider sees them.

### With the desktop app

1. Pair the computer from the tray menu, if you haven't yet
2. Choose **Local models…** in the tray menu
3. Turn on **Ubyss engine**
4. Need a model? Choose **Show what suits this computer**, then **Get**
5. In Ubyss, open **Connections**, add **Models on your computer** and pick the computer

### With the command line

You need Node 22 or newer. Install the engine and the bridge, using your server's address in place of the example.

```sh
npm install -g node-llama-cpp
```

```sh
npm install -g https://ubyss.example.com/v1/bridge/ubyss-bridge.tgz
```

Pair the computer, let Ubyss use its models, and stay connected:

```sh
ubyss-bridge pair https://ubyss.example.com
```

```sh
ubyss-bridge model add
```

```sh
ubyss-bridge run
```

Then add **Models on your computer** in **Connections**.

| Command | What it does |
| --- | --- |
| `ubyss-bridge model list` | Shows the models found on this computer |
| `ubyss-bridge model suggest` | Shows models that fit its memory and graphics card |
| `ubyss-bridge model get <owner/name>` | Downloads one from Hugging Face |
| `ubyss-bridge model add ollama` | Goes through Ollama instead |
| `ubyss-bridge model add lmstudio` | Goes through LM Studio instead |

### Good to know

- The computer must be on and connected while a task uses it. If it's off, the step says so and you can try again later
- Only that computer decides which models Ubyss may use. The server can't start a download on it
- The first call is slow, because the model has to load. A step can wait up to 30 minutes for an answer
- One engine serves every connection to that computer, and calls wait their turn

## Which model size?

Start with the biggest model that Ubyss says fits. A model that is too large runs slowly or runs out of memory. Small models are good at sorting and short rewrites, and weaker at long reasoning.

## Settings worth knowing

These belong to **Local models** on your own server. On a connected computer the engine picks them itself.

| Group | What it holds |
| --- | --- |
| Loading | Where it runs, how much text it can take in, how many layers go on the graphics card |
| Answers | Temperature, longest answer and similar. These don't reload the model |
| Lifecycle | How long it stays loaded, and how many calls may wait |

**Automatic** picks a coding, reasoning or general model for each request and prefers one that is already loaded.

The **Running** view shows what is loaded, its memory and speed, and lets you unload it.

## Where it runs

| Computer | Runs on |
| --- | --- |
| Mac | Metal, or the processor |
| Windows | CUDA, Vulkan or the processor |
| Linux and Docker | The processor, or an NVIDIA card with the [GPU setup](/docs/install-options#use-an-nvidia-card) |

If the graphics card isn't used, open the engine's check. It goes through seven points, from finding the card to getting a real answer, and says how to fix the one that failed.

## Use Ollama or LM Studio

Choose these only if you already run them.

- **On your own server:** install [Ollama](https://ollama.com/download), pull a model and add the **Ollama** connection. For LM Studio, start its server and add **LM Studio**
- **From Ubyss Cloud:** turn on **Ollama** or **LM Studio** in the desktop app's **Local models** window, or use the commands above

When Ubyss runs in Docker and Ollama runs on the same computer, use this address:

```text
http://host.docker.internal:11434
```

## If it doesn't work

| Message | What to do |
| --- | --- |
| The computer is offline | Open the desktop app there, or run `ubyss-bridge run` |
| Ollama isn't running | Open Ollama, then test the connection again |
| LM Studio's server isn't running | In LM Studio, turn it on under **Developer** |
| The engine is not installed yet | Run `npm install -g node-llama-cpp` |
