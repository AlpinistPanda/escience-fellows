# eScience Fellows Hub

A Slack-style updates board for the Netherlands eScience Center Fellowship cohort.
Built with SvelteKit 3, fully static, hosted free on GitHub Pages. **No backend.**

- **Channels** (`#announcements`, `#events`, …) — each post is a Markdown file in `src/content/posts/`
- **Threads** under every post — stored in GitHub Discussions via [giscus](https://giscus.app)
- **Unread badges**, per-channel search, fellows directory, dark mode, mobile layout

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main` — `.github/workflows/deploy.yml` builds and publishes.
4. Set `site.repo` in `src/lib/config.js` to `owner/repo` so the "Post an update" button works.

## Turn on threads (optional, 2 minutes)

1. Repo **Settings → General → Features → Discussions** ✔
2. Install the giscus app: https://github.com/apps/giscus
3. Go to https://giscus.app, enter the repo, pick a category, copy `repo-id` and `category-id`
   into `giscus` in `src/lib/config.js`.

## Posting

Click **Post an update** (opens the GitHub editor with a template), or add a file:

```md
---
title: My update
date: 2026-12-07
channel: events
pinned: false
tags: [meetup]
---
Markdown body…
```

`channel` is one of the ids in `src/lib/config.js`. You don't write your name: see below.
The site rebuilds in ~1 minute. Give fellows **write** access to the repo (or let them open PRs
for an editor to merge).

## Who posted it? (author verification)

Names typed into a post, and the author name stored in a Git commit, are both self-reported, so
the site trusts neither. Before every build, `scripts/authors.js` asks GitHub who actually
submitted each post file:

1. the author of the pull request that added it, or
2. the logged-in account that pushed the commit (from the repository's activity log).

That GitHub username is matched to a name via the fellow's profile file
(`src/content/fellows/<username>.md`) or `team` in `src/lib/config.js`, and shown as
**Name ✓ @username**. Anyone else who later changed the
file shows as *edited by @them*.

In CI the check is strict. The build (and therefore the deploy, or the PR check) **fails** if:

- GitHub can't confirm who posted or edited a post, or
- a post has an `author:` line naming someone other than the account that posted it.

Run it locally with `npm run check-authors` (it needs the repo to be on GitHub; locally,
posts show **⚠ unverified** until they're pushed).

To fully close the loop, protect `main` in **Settings → Branches**: block force-pushes, and
ideally require pull requests. Otherwise someone with write access could rewrite history.

## Fellow pages

Every fellow gets a page at `/fellows/<github-username>`, built from
`src/content/fellows/<github-username>.md`:

```md
---
name: Jane Doe
institution: Leiden University
location: Leiden
field: Bioinformatics
website: https://example.org
orcid: 0000-0000-0000-0000
linkedin: https://www.linkedin.com/in/…
project: Title of my fellowship project
---
## About
Free-form Markdown…
```

The file name must be your GitHub username. The build fails if anyone other than that user
(or someone in `team`) creates or edits the file, so nobody can change another fellow's
name or page. The page also lists the fellow's verified posts.

## Why no real-time chat?

GitHub Pages only serves static files, so live chat needs a hosted service. Options if you want it:
link an existing Slack/Mattermost via `site.chatUrl`, or add Supabase/Firebase (free tiers) for a
realtime chat panel — that adds accounts, moderation and privacy (GDPR) responsibilities.
