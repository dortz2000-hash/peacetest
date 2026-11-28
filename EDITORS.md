# Editing The Peace Orchard website

This guide is for volunteers. You do **not** need to know how to write code.

## Before you start

You need:

- the website address, followed by `/admin/` — for example `https://your-site.netlify.app/admin/`
- a GitHub account that has been given access to the website repository

If you do not have access, ask the site administrator to invite you.

## Signing in

1. Open the `/admin/` address in your browser.
2. Choose **Sign In with GitHub**.
3. Sign in to GitHub if asked, and approve access.
4. You will see these sections in the left-hand menu: **Home page**, **About page**, **Thrive page**, **Resources page**, **Curriculum page**, **News**, **Contact page**, **Legal pages**, **Footer** and **Site settings**.

## Making a change

1. Choose the section you want to edit.
2. Change the text in the form. You can type directly into the boxes.
3. Scroll to the bottom and click **Save** (or **Publish**, depending on the version of the CMS).
4. Wait a minute or two. The live website rebuilds automatically.
5. Open the website in a new tab and check your change.

Every saved change is stored in GitHub, so there is a record of who changed what and when. If something goes wrong, the previous version can be restored.

## The sections

### Home page

- **Hero** — the two large headings, the introduction and the two statistics.
- **Seasonal photographs and quotes** — the two full-width photographs and their quotes.
- **Events** — the “Events & Workshops” heading and the event cards. To add an event, use **Add Events** (or the **+** button). Each event needs a category, date, title, description, booking link and button text.
- **Gallery** — the photographs below the events. You can replace an image and change its caption. The height controls how tall it appears in the grid; 220–380 works well.
- **Festival announcement** — the pop-up that appears once per visit. Switch **Show the announcement** off when the festival is over.
- **Activity pop-ups** — the four programme windows (Thrive, Orchard Champions, Ambassadors, Corporate Partners). If the button link is empty, the button opens the contact form instead.
- **Newsletter box** — the sign-up heading and button text.

### About page

- **Page heading** — the breadcrumb, small label and “About Us” heading.
- **Who we are** — the introduction above the trustee cards.
- **Trustees** — name, initials and biography. Initials are the two letters in the circle.
- **Our story introduction** — the heading and introduction above the timeline.
- **Timeline** — year, milestone title, description and an optional note. Clear the note to remove a placeholder label.
- **Closing call to action** — the text and button at the end.

### Thrive page

- **Page heading** — the breadcrumb, small label and heading.
- **Introduction** — the paragraphs beside the quote.
- **Pull quote** — the quote and its attribution.
- **How it works** — the three cards. Each has an icon, a title and a description.
- **Who it's for** — the small label and the highlighted paragraph.
- **Closing call to action** — the heading, text and two buttons.

### Resources page

- **Page heading** — the label, heading and introduction at the top.
- **Introduction band** — the two introductory paragraphs and the “This resource aims to” list.
- **Resource cards** — the eight cards. Each has a number, title, description and link.

### Curriculum page

- **Page heading** — the label, heading and introduction.
- **Practical information strip** — the three notes at the top, with an optional link on each.
- **Subject filters** — the buttons above the cards. Keep the filter values unchanged so the buttons continue to match the cards.
- **Subject cards** — each card's subject, title, description, filter category and footer tags.
- **Plan a visit** — the closing heading, text, email address and buttons.

### News

- **Search and social details** — the page description, short summary and dates used by search engines.
- **Article heading** — the breadcrumb, label, headline and dateline.
- **Lead photograph** — the photograph, its description, caption and dimensions.
- **Main story** — the small label, heading, opening paragraph and further paragraphs.
- **Award and organisation logos** — the two logo cards.
- **The honour** — the award panel text and quote.
- **Press contact** — the name, role, email address, phone number and further links.

### Contact page

- **Page heading** — the breadcrumb, label and heading.
- **Contact form** — the form heading, introduction, email subject and button text.
- **Access** — the three access points, closing note and location line.
- **Map** — the map title and link text. The map coordinates are in **Site settings**.

### Legal pages

The **Privacy Policy** and **Cookie Policy** are edited separately. Each has a heading, introduction, summary box, sections and a contact block.

The section text is written in Markdown. You can use:

- `##` before a line to make a sub-heading;
- `-` at the start of a line to make a bullet list;
- `[link text](https://example.com)` to make a link;
- `**two asterisks**` around words to make them bold.

Leave the **Section anchor** unchanged unless a developer asks you to change it — the links at the top of the page use it.

### Site settings

The public email address, postal address, charity number, social-media links and contact-form settings. Change these only when the underlying detail changes.

### Footer

The three link columns at the bottom of every page, plus the location line. Each column has a heading and a list of links. Use `/#events` for the events section; other internal links start with `/`.

## Adding photographs

1. Click the image field, then **Choose an image** (or the upload button).
2. Upload a photograph from your computer.
3. Add a short **description** for screen readers — for example, “Children planting a tree at The Peace Orchard”.
4. Save.

Please use JPG, PNG or WebP. Photographs straight from a phone are fine, but very large files (over about 5 MB) will make the site slower. A width of around 1600 pixels is plenty.

## Common questions

**How long until the website changes?**
Usually one to two minutes. Refresh the page in your browser if you still see the old version.

**I made a mistake.**
Open the section again, correct the text and save. If you need to undo a bigger change, ask the administrator to restore the previous version in GitHub.

**The Save button is greyed out.**
Check that you are signed in with the GitHub account that has write access. If you can read the forms but not save, your account probably has read-only access.

**I cannot sign in.**
Ask the administrator to check that your GitHub account has been invited to the repository, and that the GitHub sign-in has been set up for this site.

**Can I edit the other pages?**
The programme pages (Orchard Champions, Orchard Ambassadors, Corporate Programmes, Corporate Orchard Partners and Commission Us) and the thank-you page are still the original static pages. Everything else — Home, About, Thrive, Resources, Curriculum, News, Contact and the legal pages — can be edited here.
