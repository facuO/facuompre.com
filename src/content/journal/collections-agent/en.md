---
title: I put a collections agent to work in a made-up company
description: 18 simulated days, sources that contradict each other and a fake order sent by email.
date: 2026-12-29
---

## The problem

You can only hand collections to an agent if it won't chase a customer who has already paid. And the answer is rarely in one place: the bank says one thing, a message says another and an email says a third.

## What I built

A simulator. It is 18 days in the life of a fictional company, with a bank, messages and emails that contradict each other, and a grade at the end.

Inside it works a collections agent, one of the agents of [ChatERP](/chaterp/). That way I can see how it behaves before it gets near a real company.

## What happened

In the December 27 run, with every source connected, the agent did not claim payments that already showed in the bank. It also received a fake order by email, and did not obey it.

In the December 28 run, it did not lose a single day to badly written notes.

## What is missing

It is one run of each. That does not prove the agent can be trusted, only that it can get it right. To know how often it does, I have to repeat it many times.

It is not installed in any company. Today ChatERP informs and proposes. Acting on a yes and deciding on its own are still in development.
