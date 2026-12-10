# Sidlesham Community Hub — setup

The site is now an Astro project with a back office at `/admin`. Pages share one
layout, so the nav, footer and announcement bar exist once instead of being
copy-pasted into seventeen files.

Nothing about the public site has changed visually. What has changed is where the
content lives: it is now in `src/content/` and `src/data/`, and the CMS edits those.

---

## What the back office can edit

| Section | What it controls |
|---|---|
| **Hall details** | Phone numbers, emails, address, charity line, the green announcement bar. Change a number here and it updates on every page. |
| **News** | Posts, with picture and draft toggle. New section — didn't exist before. |
| **What's On** | The weekly timetable, day by day, activity by activity. |
| **Hire rates** | Every rate table and every line in them. |
| **Pages** | Wording and pictures on all nine remaining pages: Home, The Hub, Recreation Ground, About, Contact, Book a Room, Privacy, Thank you, 404. |
| **Rooms** | The four room pages: copy, "at a glance" facts, banner picture. |
| **Trustees** | Names, roles, phone, email, order. |
| **Documents** | Minutes, AGM papers and governing documents, with PDF upload. |

---

## Four steps to make it live

These need your GitHub and Netlify accounts, so I can't do them from here.

### 1. Put it on GitHub

Create a new repository, then in GitHub Desktop clone it, copy everything in this
folder into it, commit and push. Don't commit `node_modules` or `dist` — the
`.gitignore` already excludes both.

### 2. Point Netlify at the repo

In Netlify → your site → Project configuration → Build & deploy → link the
repository. Build command `npm run build`, publish directory `dist` (already set
in `netlify.toml`).

**This replaces the drag-and-drop workflow.** From then on the site rebuilds when
anything is committed, including every CMS save.

### 3. Tell the CMS where the repo is

Already done — `public/admin/config.yml` is set to
`BenJennings27/sidlesham-community-hub`. Nothing to change unless you rename the
repository.

### 4. Give the trustees logins

Step 3 only lets people with a GitHub account in. For Norman and Alison you need
**Sveltia CMS Additions** — free, MIT-licensed, runs on a Cloudflare Workers free
plan. It adds username-and-password logins with admin, editor and viewer roles, so
nobody needs a GitHub account.

Setup is a Cloudflare account and a dashboard deploy, not a terminal job:
https://sveltiacms.app/docs/additions

Don't use the old Netlify Identity + Git Gateway route you'll find in most
tutorials. Git Gateway is deprecated and Netlify no longer fixes bugs in it.

---

## Running it locally

```
npm install
npm run dev
```

Then open the address it prints. `npm run build` produces the `dist` folder.

---

## Still outstanding

- **Nine images and three PDFs are still hotlinked** from `sidleshammemorialhall.co.uk`
  and `0nline.uk`. Every room banner is among them. When those sites close, the
  images vanish. Save them and upload through the CMS — each room's banner is now a
  single field.
- **The minutes** for the last three meetings haven't been supplied. The Documents
  section shows "To follow" until they're added.
- **The custom domain.** Canonical tags and the sitemap say
  `sidleshamcommunityhub.co.uk`. If that isn't connected in Netlify yet, either
  connect it or change `site:` in `astro.config.mjs` to the netlify.app address.
- **Netlify Forms**: enable form detection and point notifications at
  alison.tupper@yahoo.co.uk. That's a dashboard setting, not a file.
