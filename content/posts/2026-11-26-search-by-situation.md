---
title: "Search by Situation: From 16% to 74% (and Why My First 100% Was a Lie)"
description: "Agents don't type keywords, they type situations. My search found nothing for most of them. What I fixed, and how I measured it honestly."
date: 2026-11-26
draft: false
tags: ["apolo", "project", "building-in-public", "search", "testing"]
---

# Search by Situation: From 16% to 74% (and Why My First 100% Was a Lie)

**The Problem:** Support agents don't type keywords. They type what's happening: *"customer is angry, weeks in customs, no information."*

**The Reality:** My search needed almost every word to match. A long sentence found **nothing**.

---

## What I Changed

- Words like "the", "and", "very" no longer have to match
- A long phrase only needs about half of its useful words
- More synonyms, in English and Portuguese
- Every answer card can carry **situations**: short phrases an agent would actually say, in their words

---

## How I Measured It

A list of phrases, each with the card that should answer it. A script prints how often the right card is first, in the top 3, and in the top 5.

The first list gave me **100% in the top 3**.

I almost celebrated. Then I remembered: **I wrote the situation phrases while looking at that list.** Of course it passed.

So I wrote a **second list, later, without looking at the situations:**

| | list I tuned on | new phrases |
|---|---|---|
| old search | 40% | 16% |
| new matching, no situations | 84% | 58% |
| new matching + situations | 100% | 74% |

**The honest number (measured in November):** the bottom right. About **74%**.

---

## Still True

Both lists are written by me. Real phrases from real agents will behave differently. That's the next thing I need.

If this isn't enough, the next step is searching by meaning with a small model in the browser. It's heavier and it needs approval, so I won't do it until I can show it's needed.

---

## What I Took From It

**Keep a held-out list.** The number you tuned on measures your tuning. The number you didn't tune on measures your search.

---

*Part of the [Apolo project](/projects/apolo/). Still in testing, not approved for general use.*
