# Jiya Gandhi — Portfolio

An editorial, scroll-driven personal portfolio.
**Vite + React + Tailwind + framer-motion**, deployable to Vercel/Netlify.
Fully static — no database, no environment variables. All content lives in the code.

## The experience
- **Name-split intro** — "Jiya / Gandhi" splits apart to reveal the hero.
- **Editorial hero** — big serif (Fraunces) headline, a collage portrait, the
  journey line *"From Backend Developer to AI Automation Engineer"*, and a
  floating **WhatsApp + email** buttons on every page.
- Featured project rows, "currently cooking", and a horizontal "coding world" strip.
- **Equation section** (royal-blue) — `Backend × Automation × Intelligence = AI Automation Engineer`.
- Custom **pixel cursor**, film-grain texture, warm non-neon palette (cream / orange / royal blue).
- Detail pages at **`/project/:id`** and **`/journey/:id`**. Fully responsive.

## Routes
`/` home · `/project/:id` project detail · `/journey/:id` experience detail · `/reel/outreach-setup` client outreach guide for the Instagram DM link
(prompt text: `src/data/outreach-prompt.txt`) · `/posts/ai-applications` AI Engineering Guide, short link `/ai-guide`
(starter code: `src/data/rag-starter.txt`). Link previews for both guides: `GUIDES` in `vite.config.js`.
Playful pieces for both guides (stickers, notes, fonts): `src/components/Playful.jsx`, images in `public/stickers/`.

## Run it
```bash
npm install
npm run dev       # http://localhost:5173
npm run build && npm run preview
```

## Editing content
Everything is hardcoded — edit, commit, and redeploy:

| What | Where |
| --- | --- |
| Profile (name, email, phone, WhatsApp, location, GitHub/LinkedIn, résumé, avatar) | `src/lib/data.js` → `profile` |
| Experience / journey (`points` = bullets, `stack` = tools) | `src/lib/data.js` → `experience` |
| Skills & "View projects" matching (`match` words) | `src/lib/data.js` → `skillGroups` |
| Projects (text, links, stack, updates) | `src/data/projects.json` |
| Project images | `public/projects/` (referenced as `/projects/<file>` in the JSON) |
| Equation, process, principles, offers | `src/lib/data.js` |
| Portrait / résumé | `public/assets/jiya.png`, `public/Jiya_Gandhi_Resume.pdf` |

### Project fields
- `featured: true` → shown in "Things I've shipped"
- `cooking: true` → the "Currently cooking" project
- `sort_order` → display order (lowest first); every project appears in "My Coding World"
- `github_url` required; `demo_url` and `case_study_url` optional (leave `""` to hide)

## Notes
- Fonts: **Fraunces** (display serif) + **Hanken Grotesk** (sans), from Google Fonts.

## Sections and categories (v10)

- Every project has a `label` (the tag shown on its image) and a `category` (`ai`, `dashboards` or `websites`, used for ordering)
  (labels live in `categories` in `src/lib/data.js`). The label shows as a tag on every project image.
- Which projects go in AI chatbots, UI/UX explorations, My Coding World and All projects is set by the
  id lists in `src/lib/data.js` (`chatbotProjects`, `explorationProjects`, `worldProjects`, `allProjectsOrder`).
- UI/UX exploration slides play `video_url` (poster: `poster_url`), files in `public/videos/`.
- `featured: true` + `featured_order` decide "Stuff I've shipped" and its order.
- `image_position` (CSS object-position) and `image_fallback` (used if `image_url` fails) are optional.
- Images for live sites load straight from the live site. Rightland India and Kukje Overseas use a
  capture of their live homepage (`s0.wp.com/mshots`); the very first request can show a
  "generating" placeholder for a few seconds until the capture is ready.
- My Coding World is scroll-driven: `PER` (vh of scroll per project) in `src/components/CodingWorld.jsx`.
- "Projects I've delivered" rows alternate dark / light boxes automatically.

## Christmas theme (temporary)

Snow, stickers, Christmas portraits and a green / red / gold palette laid over the normal site. It turns itself off after the dates in
`src/christmas/schedule.js` (IST); outside them none of its code or images load.

- **Switch back early:** set `MODE = 'off'` in `src/christmas/schedule.js`.
- **Preview:** add `?christmas=on` or `?christmas=off` to the URL.
- **Remove it completely:** `git revert` the "Add temporary Christmas theme" commit.
- **Untouched original:** branch `original-portfolio`.
