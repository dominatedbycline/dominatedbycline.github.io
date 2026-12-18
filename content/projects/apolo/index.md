---
title: "Apolo - A Decision Guide for Customer Support"
description: "A guide that asks one question at a time until you reach the exact steps. Built with Claude. Engine, method and tools; the content stays private."
date: 2026-11-26
draft: false
featured: false
tags: ["project", "apolo", "customer-support", "ai-tools", "javascript", "python", "work-in-progress"]
---

# Apolo - A Decision Guide for Customer Support

**Status:** In testing (not approved for general use)
**Timeline:** Built in public, step by step, with Claude
**Tech Stack:** Python (build and checks), plain JavaScript (the guide), Chrome extension, Google Sheets as the data source, Playwright (tests)
**Code:** [github.com/marialu1/apolo](https://github.com/marialu1/apolo) (MIT)  
**Nature:** A real tool for a real team. The content is private, so the screenshots here come from a demo.

---

## Full Transparency

**This is not a finished product showcase.**

I'm showing the **engine, the method and the tools**. I'm not showing the content, because it belongs to where I work.

**What's working:** the engine, the build, the extension, the tests, a few themes rebuilt with the method
**What's left:** more themes, better search, real phrases from real agents
**What I'm not claiming:** I haven't measured any time savings, so I won't say it saves time.

---

## The Idea

Support knowledge bases are walls of text. The guide asks **one question at a time** (white cards) and ends in **a short list of steps** (black cards), plus what to say to the customer.

![A question card from the demo guide](/images/apolo/demo-question.png)
![An answer card from the demo guide](/images/apolo/demo-answer.png)

---

## What Makes It Interesting

- **One spreadsheet, one HTML file, one extension.** The same data feeds all of them
- **Every question declares the fact it asks**, and the build fails if the same fact is asked twice
- **Plain-language check:** short sentences, and every acronym has to be in the glossary
- **Search by situation:** agents type what's happening, not keywords, and I measure it with a held-out test
- **Rules written once:** limits and deadlines live in one place and every card reads them from there

---

## The Posts

- [Apolo: where it is](/posts/2026-11-26-apolo-decision-guide-where-it-is/)
- [Ask once: teaching a guide to stop repeating itself](/posts/2026-11-26-ask-once-support-guide/)
- [Search by situation: 16% to 74%](/posts/2026-11-26-search-by-situation/)
- [My sandbox disappeared mid-task](/posts/2026-11-26-sandbox-disappeared/)

---

## What's Next

Real agent phrases for search. The remaining themes.

**Open source now:** the engine, the method and the tools, with a fictional demo guide, are public. [Code on GitHub](https://github.com/marialu1/apolo) · [Try the demo](https://marialu1.github.io/apolo/demo/)
