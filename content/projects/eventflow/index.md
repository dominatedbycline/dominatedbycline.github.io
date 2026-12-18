---
title: "EventFlow"
description: "An event-planning prototype where an AI assistant proposes tasks and guests and the planner approves."
date: 2025-10-20
draft: false
---

**Status:** prototype. **Code:** [github.com/marialu1/eventflow](https://github.com/marialu1/eventflow) (MIT)

## The problem

A planner's work arrives as unstructured things: a voice note after a call, a forwarded email, "add Alex to the VIP table". Turning that into tasks, dates and guests by hand is slow.

## The idea

The model proposes and the planner approves. The model's output has to fit a typed schema first, with closed lists for event types and categories. Proposals from meeting notes land in a review step before anything changes.

## How it works

- FastAPI backend with 27 tables and migrations: events, guests, tasks, vendors, planners, meetings, leads.
- Each guest has an RSVP token, plus-ones and check-in. The planner dashboard is behind a login.
- Pydantic schemas sit between the model and the database, so a hallucinated category is rejected instead of saved.
- The app starts and passes its tests without any AI key.

## Checks

19 tests that run in process, with no server and no keys. One test scans the repository for key patterns.

## Limits, said plainly

- It is a prototype, not a production service.
- The main planner file is large and should be split.
- Part of the interface text is in Portuguese.
- The first version of this project had keys committed in its history. I removed them, revoked them, and published a clean version with a new history. I wrote about that choice rather than hiding it.

## Older posts

The research and build story is in the posts: [the research phase](/posts/eventflow-research-phase/), [why FastAPI](/posts/eventflow-tech-stack-decision/) and [type-safe LLM output](/posts/eventflow-caroline-pydantic-upgrade/). Some of the numbers in those posts come from my first version and were not re-measured.
