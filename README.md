# The Peace Orchard — static site + Sveltia CMS

A working demo rebuild of **thepeaceorchard.co.uk** as a static site that non-technical volunteers can edit through [Sveltia CMS](https://sveltiacms.app/).

**Demo site:** <https://peacetest-3u14.netlify.app/>  
**Editor login:** <https://peacetest-3u14.netlify.app/admin/>

The first two pages — the home page and **/about** — are driven by editable JSON. The rest of the existing site is copied through unchanged so navigation and links keep working during the migration.

```
Browser → /admin/ (Sveltia CMS) → GitHub commit → Netlify rebuild → live site
```

## Test accounts

- GitHub repository: <https://github.com/dortz2000-hash/peacetest>
- Netlify team: <https://app.netlify.com/teams/nick-dortz/projects>

These are **test** accounts. Before going live, change `repo` in `src/admin/config.yml` to the production repository and move the site to the production Netlify team.

## What is here

| Path | Purpose |
|---|---|
| `src/index.njk` | Home page template |
| `src/about.njk` | About page template |
| `src/_data/home.json` | All home-page text, events, gallery, festival and activity pop-ups |
| `src/_data/about.json` | All about-page text, trustees and timeline |
| `src/_data/footer.json` | Footer link columns and location line |
| `src/_data/site.json` | Shared contact details, address, social links and form settings |
| `src/admin/` | Sveltia CMS app and `config.yml` |
| `src/assets/css/` | The original page CSS, extracted from the static snapshot |
| `src/assets/js/` | The original inline JavaScript, extracted into files |
| `src/assets/images/` | Photographs, logos, favicons and the CMS media library |
| `src/legacy/` | The other existing pages, still their original static HTML |
| `netlify.toml` | Build command, publish directory and clean-URL redirects |

The two editable pages reproduce the original design. The original home page embedded two photographs as ~580 KB of base64 data; those are now real WebP files.

## Run it locally

```bash
npm install
npm run start
```

Then open <http://localhost:8080/> and <http://localhost:8080/admin/>.

Build only:

```bash
npm run build
```

The output is in `_site/`.

## Editing content

Open `/admin/` on the deployed site and sign in with GitHub.

- **Home page** — hero, statistics, seasonal quotes, events, gallery, festival pop-up, activity pop-ups and the newsletter box.
- **About page** — heading, trustee cards, timeline entries and the closing call to action.
- **Footer** — the three link columns, their headings and the location line.
- **Site settings** — email, address, social links, charity details and form settings.

Changes are committed straight to the `main` branch. Netlify then rebuilds and publishes automatically. There is no separate “save draft” step in this demo; a GitHub account with write access is required.

A plain-language guide for volunteers is in [`EDITORS.md`](EDITORS.md).

## Deploying to Netlify

1. Create a Netlify site from the `dortz2000-hash/peacetest` repository.
2. Build command: `npm run build`
3. Publish directory: `_site`
4. Node version: 22 (also set in `netlify.toml`).

`netlify.toml` contains the redirects for the old clean URLs (`/thrive`, `/resources`, `/contact` and so on) and the seven resource-detail shims that were already broken in the surviving 2026 deploy.

## GitHub sign-in for the CMS (required once)

Sveltia CMS uses GitHub’s OAuth flow. Netlify can act as the OAuth client, so no extra server is needed.

1. In GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**. For an organisation, use the organisation’s **Settings → Developer settings** instead.
2. Set **Homepage URL** to the site URL, e.g. `https://your-test-site.netlify.app`.
3. Set **Authorization callback URL** to `https://api.netlify.com/auth/done`.
4. Register the app, copy the **Client ID**, then generate and copy a **Client Secret**.
5. In Netlify, open the site → **Project configuration → Security → OAuth → Authentication providers**.
6. Install the **GitHub** provider and paste the Client ID and Client Secret. This is the OAuth section, not Netlify Identity.
7. Reload `/admin/` and choose **Sign In with GitHub**.

No `base_url` should be set in `src/admin/config.yml`; leaving it out is what tells Sveltia to use Netlify as the OAuth client.

For local development, the CMS also offers **Sign In Using Access Token**; a fine-grained GitHub token needs **Contents: Read and write** on the test repository.

## Before this goes live

- [ ] Replace the test repository in `src/admin/config.yml`.
- [ ] Set `site_url` and `display_url` in `src/admin/config.yml` to the production URL.
- [ ] Create the GitHub OAuth app under the production account and install it in the production Netlify site.
- [ ] Decide whether the contact forms should keep posting to `formsubmit.co/hello@thepeaceorchard.co.uk` or move to Netlify Forms.
- [ ] Check the four public “Placeholder — confirm date with trustees” labels on About and remove or replace them. They are preserved from the current site and are editable in the CMS.
- [ ] Migrate the remaining pages (Thrive, Resources, News, Contact, legal pages) into the CMS, or keep them as the copied static pages.
- [ ] Add a privacy/cookies review before publishing, because the site uses Google Fonts, an embedded Google Map and a third-party form service.

## Notes and limitations

- Contact and newsletter forms still post to `formsubmit.co`; the thank-you URL is the production `/thanks` page.
- Google Fonts and the Google Map are external requests, as on the original site.
- The legacy pages in `src/legacy/` use their original inline CSS and scripts. They are intentionally not editable yet.
- Sveltia CMS is self-hosted from `node_modules` and copied to `/admin/sveltia-cms.js` at build time, pinned by `package.json`.
- Images uploaded through the CMS go to `src/assets/images/` and are served from `/assets/images/`.
