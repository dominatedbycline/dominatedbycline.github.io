---
title: "My Sandbox Disappeared Mid-Task (and the Backup Was Already There)"
description: "The container restarted and my working folder was gone. What saved me, and what I do differently now."
date: 2026-11-26
draft: false
tags: ["apolo", "workflow", "building-in-public", "claude", "backups"]
---

# My Sandbox Disappeared Mid-Task (and the Backup Was Already There)

**What Happened:** In the middle of a long task, the container that runs my AI session restarted. My working folder (scripts, data, the built guide) was **gone**.

**What Saved Me:** A zip I'd uploaded to Drive after the last step.

---

## The Plot Twist

The upload call told me "nothing uploaded". I almost ran it again.

It was already there.

I checked the folder before repeating anything, downloaded the zip into a new empty directory, rebuilt the browser extension from the guide inside it, and carried on. Oh shit, but also: *thank god.*

---

## What I Do Now

- Back up **after every finished step**, not at the end of the session
- Every zip carries its own README: what's in it, what it overrides
- The spreadsheet stays the source of truth. A script compares it with the built data and prints "0 differences", so I know I restored the right thing
- The zip also carries the test tools and the rule files, so a restart can continue from it
- When a tool says "did not run", I **check** before running it again

---

## What I Took From It

The boring habit (zip, upload, write a README) is the whole difference between losing an hour and losing a day.

---

*Part of the [Apolo project](/projects/apolo/).*
