---
title: 'The Axios npm incident: when a dependency update is the attack'
description: 'The Axios npm incident showed just how easily an attacker can enter development environments, even through something as simple as a dependency update. Below is a brief overview of what happened, what the real risk was, and what should be done differently if we don’t want to blindly trust our own codebase.'
date: 2026-11-20
lang: en
slug: axios-npm-incident
translationKey: axios-npm-incident
tags: ['supply chain', 'npm', 'JavaScript']
---

There comes a point when the question is no longer whether our own code is secure, but how much we can trust what others have written. The recent npm incident around Axios is exactly about this, and it is quite an unpleasant reminder of how vulnerable modern development is in the background.

Axios is one of the most frequently used HTTP clients in the JavaScript environment. It is a cornerstone of many projects and often gets into applications as an indirect dependency. That is why it was particularly dangerous when compromised versions were uploaded to npm.

The attackers obtained access to a legitimate maintainer and then published versions that at first glance seemed completely harmless. The trick was in the background: a hidden component ran during installation and delivered a Remote Access Trojan (RAT) onto the system.

This was not some exotic exploit, simply an `npm install`. That was enough.

## What happened after the infection?

The goal of the malicious code was not immediate destruction, but gaining access. The installed component contacted an external server and allowed attackers remote control.

This is especially problematic in development and CI/CD environments. Through such access, the following can easily leak:

- API keys
- access tokens
- internal configurations
- even entire build pipelines

Moreover, all this often remains unnoticed. The application does not crash, it does not throw an error, it simply “just works”.

## Why was it so dangerous?

One of the biggest problems is that this is not about a suspicious, newly created package. Axios is a trusted, widely used library. Most defensive mechanisms (e.g. filtering suspicious package names) do not help in such a situation.

The other issue is automation. In modern development, dependency updates are often fully automated. A CI pipeline pulls in the new version without thinking and with it the attack as well.

And finally, there is the scope: a single compromised package can trigger a chain reaction across thousands of projects.

## What can you do?

There is no full protection, but the risk can be significantly reduced. One of the simplest steps is not to update blindly. It is worth leaving a newly released version for a few days before putting it into production. Many attacks exploit exactly the short time window after publication.

It is also worth limiting what can run during installation. npm scripts often run with full access, which makes them an ideal entry point for an attacker. In CI environments, for example, the `--ignore-scripts` option can prevent a surprising number of problems.

Visibility is also key. If there is no insight into what a dependency does during installation or at runtime, then we are essentially flying blind. This is where modern SCA and runtime monitoring tools come into the picture.

And finally, protecting access. This entire incident started with a compromised maintainer account. Without multi-factor authentication, proper token management, and minimizing permissions, this can happen again at any time.

## The lesson

The Axios case clearly shows that attackers are increasingly targeting the software supply chain. They do not want to break into your application, they would rather “walk in” through a trusted channel. Today, it is no longer enough to protect your own code. Dependencies are just as much part of the attack surface. And if we do not pay attention to them, someone else will exploit this instead of us.
