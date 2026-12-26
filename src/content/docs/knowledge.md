---
title: "Connect your notes and documents"
summary: "A folder of notes, or a search service"
group: "Connections"
order: 407
look: wizard
words: "notes folder obsidian exa search knowledge retrieval documents"
---

A knowledge connection finds passages for a **Look up** step and says where each came from.

## A folder of notes

1. Put your notes in the server's knowledge folder. That is `knowledge` inside the data folder, unless `UBYSS_KNOWLEDGE_DIR` says otherwise
2. Add a **Notes folder** connection
3. Name a folder inside it, or leave it empty to use everything
4. Fill a knowledge role with it

An Obsidian vault or a folder of Markdown files works well. With Docker, mount your folder at `/data/knowledge` in the container.

Connections can read only from that one folder, so nobody can point one at other files on the server.

## A search service

Add a **Search endpoint** connection for a service that takes a question and returns passages. For the open web, connect a search service such as Exa from the catalogue and use it as a tool.

## Which passages does it return?

The best matches, up to the number set on the step, each with its source. Ask your model to answer only from them and to say when they don't hold the answer. That catches more made-up answers than any other instruction.

To search by meaning, use a [vector store](/docs/search-documents#vector-store-search-by-meaning).
