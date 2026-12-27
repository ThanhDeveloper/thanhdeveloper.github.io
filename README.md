# thanhdeveloper.github.io

Personal portfolio: static HTML, CSS, and vanilla JavaScript, served by GitHub Pages from `master`. There is no build step and there are no runtime dependencies.

## Run locally

The page loads its content with `fetch`, so it needs a web server (opening `index.html` directly will not work):

```bash
python -m http.server 8000   # then open http://localhost:8000
node scripts/validate.mjs    # check content and asset paths before pushing
```

## Structure

```
index.html            Page shell and SEO metadata
data/*.json           All page content
js/main.js            Loads data and renders sections in order
js/sections/          One renderer per section
js/ui/                Theme, navigation, reveal and copy behaviour
js/lib/               DOM, date, data and CV helpers
css/                  base (tokens, layout), components, sections
assets/               Icons, font, images, CV
certificates/         Certificate PDFs
scripts/validate.mjs  Content checks
```

## Update the content

Edit the JSON and push. Every `id` must be unique and stable. Optional fields can be `null`.

### Add a certification

A new module in `js/` or file in `data/` can also get a preload line in `index.html`.

Put the PDF in `certificates/`, then add to `data/certifications.json`:

```json
{
  "id": "unique-id",
  "type": "certification",
  "name": "Exact name on the certificate",
  "issuer": "Issuing organization",
  "category": "Cloud",
  "issueDate": "YYYY-MM-DD",
  "expirationDate": null,
  "credentialId": null,
  "credentialUrl": null,
  "file": "certificates/your-file.pdf",
  "icon": "i-award",
  "image": null,
  "featured": false
}
```

`type` is `certification` or `course`; each is listed under its own heading. A new `category` creates its filter button. Set `image` to a logo path to replace the icon. Featured items sort first, then newest first. A past `expirationDate` is labelled "Expired".

### Add an achievement or award

Add to `data/achievements.json`. The section and its menu link appear when the list is not empty.

```json
{ "id": "unique-id", "title": "Award name", "type": "Award", "issuer": "Organization", "date": "YYYY-MM", "description": null, "url": null, "image": null }
```

### Add a project

Add to `data/projects.json`. `companyId` must match an `id` in `data/experience.json` (whose `type` is `employment` or `freelance`; freelance entries may have `"start": null`). `featured: true` shows it as a card.

```json
{ "id": "unique-id", "name": "Name", "companyId": "fpt-software", "domain": "Domain", "featured": false, "summary": "What it is and what you did.", "tech": [".NET"], "repoUrl": null, "demoUrl": null }
```

### Replace the CV

Overwrite `assets/documents/resume.docx` (primary download) and export it to `assets/documents/resume.pdf` (PDF download and preview), so both match. Paths, download names, and labels are in `data/profile.json` under `resume`; set `enabled` or `previewEnabled` to `false` to hide buttons. A missing file hides its own button. Both files are public once pushed, including anything stored inside the Word file (comments, tracked changes).

The page content does not update from the CV: edit `data/*.json` too.

### Icons

Icons come from `assets/icons/sprite.svg` (`b-*` brand marks, `i-*` interface icons). To add one, paste its SVG body into a new `<symbol id="b-name" viewBox="...">`.

### Profile and SEO

Name, role, and social links also appear in the `<head>` of `index.html` (title, meta tags, JSON-LD). Update both.

## Credits

[Geist](https://github.com/vercel/geist-font) (OFL, licence in `assets/fonts/`), [Simple Icons](https://simpleicons.org) (CC0), [Lucide](https://lucide.dev) (ISC).
