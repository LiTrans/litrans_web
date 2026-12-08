# LiTrans website

Source for [litrans.ca](https://litrans.ca), the website of the Laboratory of Innovations in Transportation at Toronto Metropolitan University.

The site is built with [Hugo](https://gohugo.io) **0.171.2** (pinned in `netlify.toml`) and deployed by Netlify on every push to `master`. Every pull request gets a Netlify deploy preview, so you can check your change before it goes live.

## Adding content

All content is Markdown with YAML front matter. You never need to touch `layouts/` to add content.

| To add… | Create | Images go in |
|---|---|---|
| A news post | `content/news/<slug>.md` (`hugo new news/<slug>.md`) | `content/news/images/` |
| A publication | `content/publications/<key>.md` (`hugo new publications/<key>.md`) | cover: `content/publications/images/`, BibTeX: `content/publications/bibtex/<key>.bib` |
| A team member | `content/team/<lastname-initial>.md` (`hugo new team/<name>.md`) | `content/team/images/` |
| A research theme | `content/projects/<slug>.md` (set `featured: true` to show it on the homepage) | `content/projects/<slug>/` |

**News.** The first image in the post is used as its card on the homepage. Set `image: /news/images/<file>` in front matter to choose a different one, and `description:` to control the summary on the News page.

**Publications.** Write `bibliography` as `"Authors, YEAR. **Title**. Venue."`. The site splits it into authors, title and venue, so keep the `**…**` around the title. `link`, `arxiv` and `bibtex` are optional; empty ones are hidden. Use a unique BibTeX key that matches the `.bib` filename.

**Team.** `role` decides where someone appears:

| `role` | Shown under |
|---|---|
| `professor` | Faculty |
| `postdoc` | Postdocs & research associates |
| `phd` | PhD students |
| `masc`, `meng` | Master's students |
| `other` | Research assistants & lab members |
| `alumni` | Alumni (on the Team page, grouped by the `date` year) |

When someone graduates, change `role` to `alumni`, set `date` to their graduation date, and put their degree and year in `position` (e.g. `"PhD, 2026"`) and their new job in `status`. The group names and order are set in `config.toml` under `[[params.team.groups]]`.

## Changing site-wide text

Headings, the hero, section intros, contact details, the "Work with us" block, partner logos and the menu are all in `config.toml`.

## Running it locally

Install Hugo 0.171.2 or newer (Netlify uses the version pinned in `netlify.toml`), then:

```sh
hugo server
```

and open http://localhost:1313. Google Analytics is not loaded during `hugo server`.

## Project structure

```
.
├── archetypes/        templates used by `hugo new`
├── assets/
│   ├── css/site.css   all styles (colour tokens at the top)
│   ├── js/site.js     mobile menu + copy-BibTeX button
│   └── img/hero.jpg   homepage photo (resized by Hugo at build time)
├── content/           all site content (news, projects, publications, team)
├── layouts/
│   ├── baseof.html    base page; single.html, list.html, contact.html, 404.html beside it
│   ├── home.html      homepage
│   ├── _partials/     header, footer, publication row, team groups, …
│   └── news/ projects/ publications/ team/   section list + single pages
├── netlify.toml       Netlify build settings (Hugo version)
├── static/            files copied as-is (logos, favicon, Netlify _redirects)
└── config.toml        site configuration and text
```

## Issues and suggestions

Use the [issue tracker](https://github.com/LiTrans/litrans_web/issues). For bigger changes, open an issue first to discuss the idea, then submit a [pull request](https://github.com/LiTrans/litrans_web/compare).
