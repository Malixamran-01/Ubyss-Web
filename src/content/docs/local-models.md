---
title: "Run models on your own computer"
summary: "Built-in models and Ollama"
group: "Connections"
order: 403
look: dino
words: "local gpu ollama lm studio gguf llama private offline cuda metal vulkan"
---

Local models cost nothing per call, and your text stays on your machine. Ubyss can run them itself or use Ollama.

## Use the built-in engine

1. Open **Connections** and add **Local models**
2. Pick a suggested model, or one already on the computer. Ubyss finds files from Ollama, LM Studio, Hugging Face, Jan and GPT4All
3. Wait for the download. It can be paused and resumed, and it's checked before use
4. Choose the model for a role in your workspace

Suggestions are checked against your memory and graphics card. If a model won't fit, Ubyss says why.

### Which model size?

Start with the biggest model that Ubyss says fits. A model that is too large runs slowly or runs out of memory. Small models are good at sorting and short rewrites, and weaker at long reasoning.

## Settings worth knowing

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

## Use Ollama instead

1. Install [Ollama](https://ollama.com/download) and pull a model
2. Add the **Ollama** connection

When Ubyss runs in Docker and Ollama runs on the same computer, use this address:

```text
http://host.docker.internal:11434
```

If it says Ollama isn't running, start Ollama and test the connection again.
