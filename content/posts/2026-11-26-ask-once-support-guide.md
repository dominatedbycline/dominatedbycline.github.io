---
title: "Ask Once: Teaching a Support Guide to Stop Repeating Itself"
description: "I said my guide never repeated a question. I was measuring the wrong thing. The check that actually works, and what it cost."
date: 2026-11-26
draft: false
tags: ["apolo", "project", "building-in-public", "testing", "claude"]
---

# Ask Once: Teaching a Support Guide to Stop Repeating Itself

**The Claim:** "No question repeats on any path."

**The Reality:** It did. My test just couldn't see it.

**The Fix:** Make every question declare the fact it asks.

---

## How I Found Out

I told Claude (and myself) that the guide never repeated a question. We had a test. It passed.

Then I read the guide like an agent would, and the same fact was being asked in **two different cards**. The "which country is this?" question existed twice. Same words, same options, two cards.

**What my test checked:** the *same card* twice on one path.

**What I actually cared about:** the *same information* asked twice.

**The gap between those two things?** Embarrassing.

---

## The Fix

Every question card now declares what it asks, with a fixed name. Then the build checks:

- two cards declaring the same fact → **build fails** ("keep one and link to it")
- one path asking the same fact twice → **build fails**
- questions nobody declared → a safety net warns about identical titles and almost identical options
- answer cards sharing a step → listed, so I can decide if they should be one note

The rules live in a small JSON file, not in the code. And the check runs inside the build. I literally can't forget it.

---

## One Card, Two Paths

The part I'm weirdly proud of: the engine can **remember where you came from**.

A button can set a flag. The options on the next card can depend on that flag. So a single "which country?" card can serve two different paths, instead of existing twice.

---

## What It Cost (because nothing is free)

Not everything got better.

**Average questions per path went UP.** From 3.1 to 3.9.

Why? I added a new first question ("is there already a case for this order?"), and everybody has to answer it. Each fact is asked once, but there are more questions up front.

I'm keeping it. I just won't pretend it was free.

---

## What I Took From It

- Measure what you actually care about, not what's easy to measure
- Make humans (and me) **declare** things instead of making a tool guess
- Put the rules in data, so the tool can grow
- Read your own thing like a stranger would

---

*Part of the [Apolo project](/projects/apolo/). Still in testing, not approved for general use.*
