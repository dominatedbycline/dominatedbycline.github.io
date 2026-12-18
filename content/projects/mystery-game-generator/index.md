---
title: "Bringing Drama"
description: "A method and toolkit for designing murder-mystery games with a language model, without letting the model decide everything."
date: 2026-12-18
draft: false
---

**Status:** method and toolkit. **Code:** [github.com/marialu1/bringing-drama](https://github.com/marialu1/bringing-drama) (MIT)

## The problem

Ask a model for a murder mystery and you get a plausible one: generic motives, characters who all know the same things, a plot that sags in the middle, and no way to tell why.

## The idea

A person writes the skeleton. The model adds depth, not structure. The game is scored on six dramatic metrics, five of them deterministic, so the weakest part is named and rewritten.

## How it works

- Six metrics: relationship diversity, structure over three acts, information asymmetry, murderer centrality in the relationship graph, equity of objectives, and a motive classified by a model judge.
- Six ordered stages: world, structure, cast, gameplay, marketing, final.
- Gates are plain functions that list every reason a stage is incomplete.
- An approval ledger refuses to decide a later stage while an earlier one is unresolved, and a revision needs a note.
- The model judge can be replaced by a fake one, so the 29 tests run offline.

## Limits, said plainly

The metrics are proxies and their targets are design choices, not research findings. A high score does not make a game fun, and playtests with real people are the test that matters. The repository holds only an invented example, no real game content.
