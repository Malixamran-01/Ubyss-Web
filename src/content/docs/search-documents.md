---
title: "Answer from your documents"
summary: "Look things up by words or by meaning"
group: "Build workflows"
order: 309
look: wizard
words: "rag vector embeddings knowledge lookup search notes pdf handbook"
---

There are two ways to give a workflow your own knowledge.

## Look up: search where the documents are

A **Look up** step searches a knowledge connection and returns the best passages with where each came from. [Connect a notes folder or search service](/docs/knowledge)

1. Add a **Look up** step
2. Write what to look for, such as `{{input.question}}`
3. Set how many passages to pass on, from 1 to 20. The default is 5
4. Add a model step that answers from `{{steps.find.output}}` and names its sources

Nothing is copied. The documents stay where they are.

## Vector store: search by meaning

A **Vector store** step keeps text in the workspace and finds it by meaning, so *time off* also finds *annual leave*. It needs a role filled by a model that makes embeddings, from an OpenAI-compatible connection or Ollama.

It does one of three things:

| Choice | What it does |
| --- | --- |
| Add | Splits text, files or web pages into pieces and stores them |
| Search | Returns the closest pieces |
| Delete | Removes one document or the whole collection |

Give each document a name when you add it. Adding the same name again replaces the old copy.

### Settings

- **Collection** is the name of the store, such as *handbook*
- Pieces are 1,000 characters long and overlap by 150, unless you change that
- A search returns 5 pieces by default, and up to 50
- A lowest score leaves out weak matches

Use the same embedding model for everything in a collection. Pieces made by different models can't be compared.

## Which should I use?

Start with **Look up** if your notes are already in a folder. Use the **Vector store** when people ask in different words than the documents use, or when the documents arrive as uploads or web pages.
