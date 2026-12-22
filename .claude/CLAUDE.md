# CLAUDE.md

## Project

This one repo, `Abhinaykotla/Abhinaykotla`, does three public jobs at once, all read by
recruiters and hiring managers:

1. **The website**, live at https://abhinaykotla.com. GitHub Pages serves `main` from the repo
   root (`CNAME` sets the domain), so **every push to `main` is a production deploy**, with no
   staging.
2. **The GitHub profile page.** Because the repo name matches the username, `readme.md` renders
   at the top of github.com/Abhinaykotla. Writing in it is writing on the public profile, not in
   project docs. It is an introduction, not a resume: the banner picture, a short first-person
   intro, the Lab pieces as links, then where I've worked and other things I've built as
   one-line lists that point to the site for detail. No emoji, badges or stats widgets.
3. **The resume download.** The PDF ships with the site (see Resume below).

Static vanilla HTML/CSS/JS: no build step, no package.json, no framework, no tests. Run locally
with `python serve.py` on http://localhost:8000 (it also forces PDFs to download).

### Look

Near-black page, one typeface, thin line drawings, one yellow accent. That is the whole kit:

- Archivo, self-hosted as a variable font (`fonts/archivo-latin.woff2`), set in three widths:
  wide for display (`.display`, `--wide`), normal for text, narrow for labels inside drawings
  (`--narrow`). Monospace appears only in the terminal and the simulation's audit log.
- Yellow (`--accent`) marks the one thing to look at or click next. Nothing else is coloured.
- No icon font, no photos or video in the page chrome, no cards. Content sits in ruled rows.
- Every page is a `.wrap` (a size container, so display type can use `cqw`) holding a 12-column
  `.grid` (4 columns under 760px). Shared pieces: `.bar` (top bar), `.sh` (section head), `.row`
  (index row), `.btn`, `.end` (footer), `.page-head` and `.end-links` for inner pages.

### Layout

- `index.html`: the home page, holding two views: `#web-interface` and `#cli-interface`, a
  terminal emulator. Ctrl/Cmd+K swaps them, Esc returns, `index.html#terminal` opens the terminal
  directly, and any `[data-terminal]` element opens it on click.
- Home, top to bottom: the name, one intro line, the career map, then Lab, Work, Projects, Stack,
  Education, Writing and the contact footer. The HTML holds only empty containers.
- `js/data/`: all content, as `window.<name>Data` globals (`personal`, `education`, `skills`,
  `experience`, `projects`, `map`, `lab`, `demo`, `blog`, `cli`), plus `images/`, `video/` and the
  resume PDF. Edit content here, not in HTML.
- The career map is an SVG drawn by `js/web-interface.js` from `js/data/map.js`: one stop per
  role, placed by date, each linking to its row in Work or Education. Time is scaled so "Now" is
  always the last point. On a phone it scrolls sideways and opens at the right end.
- The Lab ("try the things I built") is one page per piece. `labData` in `js/data/lab.js` lists
  the pieces; `js/lab-rows.js` draws them as rows on the home page and under "More in the Lab" on
  each lab page. A job or project points at its pieces with `lab` in `experience.js` or
  `projects.js`.
  - `lab-request.html` + `js/lab-request.js`: "Follow one request", a pinned line drawing that
    scrolling moves through six stops. The copy is `labRequestData`; the labels inside the drawing
    are SVG text in the HTML.
  - `lab-approve.html` + `js/lab-approve.js`: "Approve the plan", the Co-pilot simulation from
    `js/data/demo.js` (plan approval, spend ledger, audit log, "try to break it"). It is labelled
    a simulation; keep it that way.
  - `lab-shrink.html` + `js/lab-shrink.js`: "Shrink a model", two squares drawn to scale from
    `labShrinkData`.
  - The terminal is the fourth piece.
- `js/data-loader.js` merges the data into `window.portfolioData`; `js/web-interface.js` renders
  the home view from it; `js/cli-interface.js` runs the terminal; `js/main.js` is the shell on
  every page (view switch, resume download, active nav).
- `blog.html` lists posts and `blog-post.html?slug=<slug>` renders one. The posts are in
  `js/data/blog.js` (each a full HTML string, with images in `js/data/images/blog/<slug>/`) and
  `js/blog.js` renders both pages.
- `css/main.css` imports `variables.css` (theme tokens and the font), `base.css` (the shared
  pieces above) and `components/cli.css`. Page styles are linked on their own:
  `css/pages/home.css`, `lab.css`, `blog.css`, `resume.css`.
- `resume.html` is a fallback download page. `serve.py` and `start-server.bat` are local only.
- In the repo root: `favicon.svg` (the yellow "Now" dot of the map), `favicon.ico` and
  `apple-touch-icon.png` (bitmaps of it), and `og.png`, the 1200x630 link preview card (name,
  headline and the career map). Every page's `<head>` links them. `readme-banner.png` is the same
  drawing, wider, at the top of `readme.md`. Both are pictures: redraw them if the name, the
  headline or the map changes.
- Leftover files: the blog cover images (the `image` field in `js/data/blog.js`) and the paper
  figures the post does not use are no longer shown. Leave them unless asked.

### Resume

- The LaTeX source lives outside this repo. The owner compiles it to `js/data/Abhinay_s_CV.pdf`
  (renamed from `Abhinay's_CV.pdf` on 2026-10-06). A rename breaks outside links to the old URL
  and must update every reference: every `.html` page (the Resume links in the top bar and the
  footer), `js/data/personal.js` and `readme.md`.
- The web buttons (any `.js-resume` link, handled in `js/main.js`) fetch the PDF and save it as
  `Abhinay_Kotla_Resume.pdf`, falling back to `resume.html`. The CLI `resume` command clicks the
  first of those links, so there is one download path.
- To ship a new resume: commit the PDF and push. Nothing else caches it.

### Gotchas

- Career facts are hand-copied into several places, and a change must land in all of them:
  `js/data/*.js` (the map stops in `map.js` and the Lab copy in `lab.js` repeat roles, dates and
  numbers), the CLI strings in `js/data/cli.js` (the CLI reads only those and `projects.js`),
  `readme.md`, and the resume PDF. A few facts also sit in HTML: the section intros in
  `index.html` (e.g. "Six roles and two products I co-founded"), the `<meta>` descriptions, and
  the drawing labels in `lab-request.html`.
- Public pages (site, README) leave out the exact database-hole counts and the ad spend that
  the resume carries, the same rule as LinkedIn. No city or area either: say "anywhere in the US" (Abhi, 2026-12-22).
- Bump the `?v=NN` on the `<script>`/`<link>` tag of any JS/CSS file you change, on every page
  that loads it. `variables.css`, `base.css` and `cli.css` are imported by `main.css` and have no
  tag of their own: a browser may reuse them for up to ten minutes (GitHub Pages caching), so hard
  reload before judging a change to one of them.
- Pages are drawn by scripts at the end of the body. So that a slow connection never shows a
  half-built page that then jumps, a short inline script in each page's `<head>` sets `.pending`
  on `<html>`, `css/base.css` hides `main` (except `.name` and `.page-head`) and `.end` while it
  is set, and `js/main.js` clears it. A new page needs that head script, and `js/main.js` must stay
  the last script on every page. `resume.html` is plain HTML and has no head script.
- There is no service worker. `sw.js` is a removal script for browsers that still hold the old
  one (it cached pages and served them stale): it deletes that cache, unregisters and reloads.
  Nothing registers it; leave the file in place and do not add caching to it.

## Working with me

- Short and plain by default; depth only when I ask. Commit messages and plans stay thorough.
- End every reply with a `Pending tasks` list (one line each, or "none") and a single `Next:`
  line with your recommendation.
- Never a bare question: give the problem, the options with their consequences, and your
  recommendation first. Batch open questions into one `AskUserQuestion`, recommended option first.
- Decide small, reversible calls yourself and say so. A settled question stays settled; if the
  scope moved, say what changed instead of asking again.
- I often dictate: infer the obvious word, and ask only where the readings change the work.
- Report outcomes as they are: show a failed check, name a skipped step.

## How work gets done

- You do the work yourself, start to finish: plan, build, test, deliver.
- A clear small fix: name the scope, do it, report. Bigger or multi-step work: plan each task
  (problem, files, what it leaves out) and get a nod before coding.
- Write code only where a caller needs it. A change that replaces an old path deletes it in the
  same commit: no commented-out code, no "legacy" branches.

## Subagents

- Only to keep your context clean (a wide search, a long doc) or when I ask for a fan-out. As few
  as the work needs, usually one.
- Pass `model` on every dispatch, and tell me which model each one runs:
  - `haiku` for small, cheap tasks: lookups, greps, pulling one fact from a file.
  - `sonnet` for almost everything else: research, review, multi-file work.
  - `opus` only when absolutely needed: sonnet tried and fell short, or a genuine dead end.
  - Never `fable`.
- Never `fork` delegated work: a fork always runs the session's model, whatever `model` says.

## Git

- The default branch is `main`, and that is usually where I work. Stay on the checked-out branch;
  never create, switch or delete a branch or worktree unless I ask.
- One commit per step, as soon as that step works. Never batch at the end.
- `git status --short` before committing, then stage the files you changed by name. Never
  `git add -A` / `.`, `git stash`, `git reset --hard` or `--no-verify`.
- Conventional Commit subject plus a prose body: what changed, why, and anything worth knowing.
  Pass the message on stdin through a bash heredoc (`git commit -F - <<'MSG'`), never a
  PowerShell here-string.
- Never push unless I ask in that message: one approval, one push. Force-push needs its own ask.

## UI and copy

- No em or en dashes in text a person reads (a numeric range is fine).
- No internal detail in user text: codenames, ticket refs, thresholds or raw metrics. Give a plain
  label and a next step. Unshipped features say "coming soon", never a date.
- Steps and collapsibles, never a blob of text. Walk the reader through.
- No layout shift on load, no scale or translate on hover, no skeleton loaders unless asked.
- Use the project's theme tokens (`css/variables.css`), not raw colors. Extend an existing control
  rather than adding a parallel one.
- Screenshot visual work and judge it before calling it done. Browser checks and screenshots run
  in Playwright, never in my own Chrome.
