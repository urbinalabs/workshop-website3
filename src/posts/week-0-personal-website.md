---
title: 'Week 0: Personal Website'
slug: week-0-personal-website
date: 2026-04-25
status: Completed
summary: A short post explaining why this static personal website exists and what tradeoffs shaped it.
---

# Goals

Build a personal website that gives each student a real artifact to test, build, package, scan, and deploy.

The site should also become the place where students publish weekly posts before starting new technical initiatives.

# Background

A blank page is too small to teach useful delivery habits. A full application would distract students from pipelines and cloud infrastructure.

This website is intentionally in the middle: real enough to build and deploy, small enough to understand quickly.

# Design

The site uses Vue and Vite to generate static HTML in `dist`.

Students edit profile data in `site.config.json` and write posts as markdown files in `src/posts`.

Each post gets a friendly static URL such as `/posts/week-0-personal-website.html`.

# Decisions

- Use a static site so the first deployment does not need a server, database, or secrets.
- Use Vue and Vite so students practice a modern build and test workflow.
- Store profile data in JSON so students can customize the site without editing Vue code.
- Render markdown at build time so posts are plain text, reviewable, and easy to publish.
- Disable raw HTML in markdown so posts stay safe by default.

# Tradeoffs

Static generation means students must rebuild the site after editing content. That is acceptable because the workshop is about learning build and deployment pipelines.

Vue adds more dependencies than plain HTML. That is acceptable because students need something realistic enough for testing, packaging, and scanning.

# Operations

The expected workflow is simple:

1. Write or edit a post.
2. Run formatting, type checks, tests, and build.
3. Package the generated `dist` folder.
4. Deploy the artifact to the cloud.

Future posts can propose container packaging, image scanning, infrastructure provisioning, monitoring, and rollback strategies.
