---
title: "Apolo: I'm Building a Decision Guide for Customer Support (Here's Where It Is)"
description: "A guide that asks one question at a time until you reach the exact steps. Built with Claude, tested the hard way. The honest status report."
date: 2026-11-26
draft: false
tags: ["apolo", "project", "building-in-public", "claude", "customer-support", "work-in-progress"]
---

# Apolo: I'm Building a Decision Guide for Customer Support

**The Problem:** Support knowledge bases are walls of text. Twenty pages, forty exceptions, and you have a customer waiting in the chat.

**My Idea:** What if the guide asked **one question at a time**, and you only ever saw the next step?

**The Reality:** That sounds simple. It is not. This is the status report.

---

## What Apolo Is

A decision guide for support agents. You pick a situation. It asks a question. You answer. It asks the next one. At the end you get a short list of steps, plus what to say to the customer.

White cards are questions. Black cards are the answers.

![A question card from the demo guide](/images/apolo/demo-question.png)

![An answer card from the demo guide](/images/apolo/demo-answer.png)

**A note on these screenshots:** they come from a neutral demo. The real content belongs to where I work, so I can't show it. What I **can** show is the engine, the method and the tools. That's the part I'm proud of anyway.

---

## How It's Built (the boring-but-important part)

- **One spreadsheet is the source of truth.** Cards, links, notes, templates.
- **One script builds one HTML file.** No server, no install. You open it and it works.
- **The same data feeds a Chrome extension**, so it sits in a side panel next to the case.
- **Claude writes and checks a lot of it.** I decide what the guide should do. Claude does the building, the tests and the first audit.

**What I thought it would be:** "Turn a document into flowcharts."

**What it actually is:** A tiny product with a data model, a build pipeline, a test suite and a lot of opinions about wording.

---

## What I've Learned So Far

### 1. Ask the same thing once

My guide was repeating questions and my own test couldn't see it. [I wrote about that here](/posts/2026-11-26-ask-once-support-guide/).

### 2. Agents type situations, not keywords

"Customer is angry, weeks in customs, no information." My search found nothing. [The fix, and the numbers, are here](/posts/2026-11-26-search-by-situation/).

### 3. Short sentences beat clever sentences

I added a check that flags long sentences and any acronym that isn't in the glossary. It's annoying. It's right.

### 4. Back up after every step

My sandbox disappeared mid-task. [That story is here](/posts/2026-11-26-sandbox-disappeared/).

---

## Where It Is Right Now

**Working:** the engine, the build, the extension, the tests, a handful of themes rebuilt with the method.

**Not working yet:** a lot of themes still need the same treatment. Search is good, not great. The chat mode isn't what I want it to be.

**Not claiming:** I haven't measured how much time it saves, so I'm not going to tell you it saves any. It is still in testing and not approved for general use.

---

## What's Next

- Real phrases from real agents, to test search properly
- The rest of the themes, one at a time
- Done since: the engine is now open source, without the content. [Code](https://github.com/marialu1/apolo) and [demo](https://marialu1.github.io/apolo/demo/)

I'll keep posting as I go. Messy parts included.
