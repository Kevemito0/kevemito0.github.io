# Content guide

How to update the portfolio's content. You don't need to touch any layout code for these tasks.

**After every change:**

```bash
npm run dev      # preview at http://localhost:4321 while you edit
npm run check    # catches typos in project files (wrong field names, missing images…)
npm run build    # make sure the site still builds
```

Then commit and push to `main`. GitHub Actions publishes the site automatically in about a minute.

---

## Where things live

| What | File |
| --- | --- |
| Name, social links, email, CV, game settings | `src/site.config.ts` (`site` and `game`) |
| About page (bio, interests, education, skills…) | `src/site.config.ts` (`about`) |
| Projects (games and software) | `src/content/projects/*.md` — one file per project |
| Project screenshots | `src/assets/projects/<project-name>/` |
| Gameplay videos (small files) | `public/videos/` |
| CV PDF | `public/documents/` |
| Colors and fonts | `src/styles/global.css` (the `@theme` block) |

---

## Add a new game

1. Copy `src/content/projects/_template.md` and rename the copy, e.g. `my-new-game.md`.
   The file name becomes the page address: `/projects/my-new-game/`. Use lowercase letters, numbers, and dashes.
2. Fill in the fields between the `---` lines. Only `title` and `summary` are required — **delete any line you don't have real information for**. Empty sections are hidden on the website automatically.
3. Below the second `---`, write the project overview in normal Markdown text. You can add your own sections:

   ```md
   ## Game design
   Text…

   ## Technical details
   Text…
   ```

4. Set `draft: false` (or delete the `draft` line) to publish it.

**Field reference** (all optional except `title` and `summary`):

| Field | Example | Notes |
| --- | --- | --- |
| `title` | `"Celestial Echo"` | Required |
| `summary` | `"A surreal comedy game…"` | Required. 1–2 sentences, shown on cards |
| `category` | `"game"` or `"software"` | Default `"game"`. Software projects get their own section |
| `status` | `"Released"`, `"Demo"`, `"In Development"` | |
| `projectType` | `"Game Jam"`, `"University Project"` | |
| `engine` | `"Unity"` | |
| `platform` | `"Roblox"` | |
| `role` | `"Gameplay Programmer"` | |
| `year` | `2024` | A number, no quotes |
| `team` | `"Team of 4"` | |
| `contributions` | list of strings | Shown as "My contributions" |
| `tech` | `["Unity", "C#"]` | Shown as "Technology" |
| `credits` | list of strings | Honesty notes: AI assistance, third-party assets… |
| `tags` | `["3D", "Puzzle"]` | Shown on cards |
| `cover`, `coverAlt` | see "Add screenshots" | |
| `gallery` | see "Add screenshots" | |
| `video` | see "Add a video" | |
| `links` | see below | Buttons at the top of the project page |
| `featured` | `true` | Shows the project on the homepage |
| `order` | `1` | Lower numbers come first |
| `draft` | `true` | Hides the project |

Text with special characters (`:`, `#`, quotes) must be inside double quotes. Lists look like this:

```yaml
contributions:
  - "First thing I did"
  - "Second thing I did"
links:
  - label: "Play on itch.io"
    url: "https://kevemito.itch.io/my-game"
```

## Change project text

Open the project's file in `src/content/projects/` and edit it: the fields at the top (summary, role, contributions…) or the overview text below the second `---`.

## Add screenshots

1. Create a folder named after the project, e.g. `src/assets/projects/celestial-echo/`.
2. Put the **original** PNG or JPG files there (keep sensible names like `cover.png`, `screenshot-1.png`). Don't convert them yourself: when the site is built, Astro automatically creates small, optimized WebP versions in several sizes. The original files stay unchanged.
3. Reference them in the project file. Paths are relative to the `.md` file, so they start with `../../assets/`:

   ```yaml
   cover: "../../assets/projects/celestial-echo/cover.png"
   coverAlt: "The baby's room at night"
   gallery:
     - image: "../../assets/projects/celestial-echo/screenshot-1.png"
       alt: "Recording a conversation with the baby monitor"
     - image: "../../assets/projects/celestial-echo/screenshot-2.png"
       alt: "Editing words with the alphabet toy"
   ```

Every gallery image needs a short `alt` text describing it (for screen readers). Use **real screenshots only** — never concept art or AI-generated images presented as gameplay.

If a path is wrong, `npm run check` / `npm run build` shows an error naming the file.

## Add a video

GitHub rejects files over 100 MB, and large videos make the repository slow, so there are two options:

**Option A — YouTube (best for long or large videos).** Upload the video to YouTube (it can be "Unlisted"), then use the embed address with the video ID:

```yaml
video:
  src: "https://www.youtube-nocookie.com/embed/VIDEO_ID"
  title: "Celestial Echo gameplay"
  poster: "../../assets/projects/celestial-echo/cover.png"   # optional preview image
```

The video only loads when the visitor presses Play.

**Option B — a small file on the site (aim for under ~15 MB).** Compress it first, for example with [HandBrake](https://handbrake.fr/) (free) or `ffmpeg`:

```bash
ffmpeg -i original.mp4 -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart public/videos/celestial-echo.mp4
```

(`-an` removes the sound; drop it to keep audio.) Then:

```yaml
video:
  src: "/videos/celestial-echo.mp4"
  title: "Celestial Echo gameplay"
  poster: "../../assets/projects/celestial-echo/cover.png"
```

Keep your original, uncompressed videos outside the repository (e.g. in Google Drive).

## Update the CV

1. Remove the phone number and other private details from the PDF.
2. Save it as `public/documents/kerem-cakilli-cv.pdf` (replace the old file when updating).
3. In `src/site.config.ts`, set:

   ```ts
   resumeUrl: '/documents/kerem-cakilli-cv.pdf',
   ```

A "Download CV" button then appears on the About page. Set it back to `null` to hide it.

## Edit social links and email

In `src/site.config.ts`, edit the `socials` list. Each entry has a label, a URL, and an icon (`github`, `linkedin`, `itch`, `mail`, or `link`):

```ts
{ label: 'itch.io', url: 'https://kevemito.itch.io/', icon: 'itch' },
```

They appear in the footer and on the About page. To show a contact email, set `email: 'name@example.com'` (or `null` to hide it).

## Edit the About page

Everything is in the `about` object in `src/site.config.ts`: `bio` (paragraphs), `interests`, `education`, `internships`, `training`, `skills`, `languages`. Follow the examples in the comments. An empty list (`[]`) hides that section.

## Feature a project on the homepage

In the project's file, set:

```yaml
featured: true
order: 1      # 1 = first; the homepage shows up to 4 featured games
```

To remove it from the homepage, set `featured: false`. The Projects page always lists every published project, sorted by `order`.
