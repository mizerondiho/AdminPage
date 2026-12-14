# Child Site Architecture

This document describes how a child site works inside the AdminPage launcher.
It does not describe the launcher interface itself.

## Overview

Each child is a complete, independently deployable website in its own folder.
A child must not rely on files in the AdminPage root or another child folder.

The recommended child structure is:

```text
ChildName-main/
├── index.html
├── styles.css
├── script.js
├── config.js
├── README.md
└── images/
    ├── hero.jpg
    └── gallery-image.jpg
```

Some existing children keep image files in the folder root instead of an `images/`
directory. Both layouts can work if `config.js` and `script.js` use matching,
relative paths.

## Launcher Registration

AdminPage reads the array in the root `config.json`:

```json
[
  "Delton-main",
  "KitKitConvenience-main",
  "Sunshine-Food-Mart-main"
]
```

An entry can be:

- A folder name, such as `"Delton-main"`
- A relative path, such as `"Delton-main/index.html"`
- An object with a custom name and URL:

```json
[
  {
    "name": "Delton Grocery",
    "url": "Delton-main/index.html"
  }
]
```

Folder entries are resolved to `FolderName/index.html`.

Only folders containing a valid `index.html` are shown. AdminPage fetches the
page, reads its `<title>`, and uses that title as the button label. Existing
titling conventions such as `Business Name | Description` are shortened to the
business name when possible.

For a custom display name, use the object form. The custom name takes precedence
over the HTML title.

## The HTML File

Every child must have an `index.html` at its folder root. It should include only
relative asset paths:

```html
<link rel="stylesheet" href="./styles.css">
<script src="./config.js"></script>
<script src="./script.js"></script>
```

The HTML should contain:

- A document `<title>`
- Page landmarks such as `header`, `main`, `section`, and `footer`
- Stable element IDs referenced by the child `script.js`
- A viewport meta tag
- Descriptive image alternative text

Example asset references:

```html
<img src="./images/hero.jpg" alt="Exterior of the store">
<a href="#location">Visit Us</a>
```

Use paths beginning at the child folder. Do not use paths beginning at
`/AdminPage/`, `/workspaces/`, or another child folder.

## Configuration Pattern

Existing data-driven children use `config.js` as their content and settings
file. It defines a browser-global `SITE` object:

```javascript
const SITE = {
  name: "Example Store",
  tagline: "Everyday essentials",
  phone: "(780) 555-0123",
  address: ["123 Example Avenue", "Edmonton, Alberta"],

  hero: {
    eyebrow: "North Edmonton",
    line1: "Fresh choices.",
    line2: "Close to home.",
    text: "A short introduction.",
    image: "images/hero.jpg"
  }
};
```

`config.js` should be loaded before `script.js`:

```html
<script src="./config.js"></script>
<script src="./script.js"></script>
```

Keep editable business content in `config.js`, including:

- Business name and tagline
- Telephone number and address
- Opening hours
- Links
- Page headings and descriptions
- Image paths
- Theme colours
- Font choices

Do not duplicate business content in `script.js` when it can be stored in
`config.js`.

## Script Pattern

`script.js` reads `SITE` and fills the HTML with content.

The script should:

1. Read elements from `index.html`.
2. Populate text and links from `SITE`.
3. Build repeated sections such as cards and opening hours.
4. Add menu, theme, map, and gallery behavior.
5. Keep DOM element IDs and `config.js` fields consistent.

A typical image loader should preserve a relative path exactly:

```javascript
function fillImage(element, path, alt) {
  if (!element || !path) return;

  const image = document.createElement("img");
  image.src = path;
  image.alt = alt || "";
  image.loading = "lazy";
  element.replaceChildren(image);
}
```

If a child needs a fallback for bare image names, it should implement that
fallback inside the child, not in AdminPage. This keeps deployment behavior
predictable when the folder is moved or hosted separately.

## Image and Asset Rules

Recommended rule:

- Put child assets in `images/`
- Store paths as `images/hero.jpg` or `./images/hero.jpg`
- Never reference `/workspaces/AdminPage/...`
- Never reference another child's asset folder
- Use `loading="lazy"` for below-the-fold images
- Keep the hero image reasonably optimized
- Use descriptive `alt` text
- Do not claim placeholder or stock imagery represents the real business

For a different asset layout, document the layout in the child and make every
path match the real file location.

Example:

```text
Example-main/
├── index.html
└── images/
    └── hero.jpg
```

The matching reference is:

```html
<img src="./images/hero.jpg" alt="Example Store exterior">
```

## CSS Pattern

The child owns its own `styles.css`. It should define its palette and typography
locally, or load font styles in `index.html`.

The child stylesheet should include:

- Desktop layout
- Tablet breakpoints
- Mobile breakpoints
- Visible keyboard focus
- Responsive navigation
- Relative image sizing
- `object-fit: cover` where fixed image crops are intentional

AdminPage styles must not be required for a child to render correctly.

## Standalone Deployment

A child folder can be deployed directly by copying or uploading the folder.
The deployment root must contain the child's `index.html`.

For example:

```text
https://example.com/Example-main/
```

or:

```text
https://example.com/
```

after copying `Example-main/index.html` and all child assets into that deployment
root.

Opening the child folder over a local HTTP server verifies the standalone layout:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/Example-main/`.

## Adding a New Child

1. Create a new folder at the AdminPage root.
2. Add `index.html`, `styles.css`, `script.js`, and optional `config.js`.
3. Add child-owned assets in an `images/` or `assets/` folder.
4. Give the page a descriptive `<title>`.
5. Ensure all paths are relative to the child folder.
6. Test the child by opening its folder directly under the local server.
7. Add the folder name or `index.html` path to the root `config.json`.

Example:

```json
"Example-main"
```

The next full launcher reload should discover and add the site button
automatically.

## What the Child Should Not Depend On

Do not make a child depend on:

- AdminPage `index.html`
- AdminPage `styles.css`
- AdminPage `script.js`
- Another child folder
- Absolute workspace paths
- Main-launcher URL hashes
- Files outside the child deployment folder

This separation allows each child to remain a complete standalone site and
allows AdminPage to present it by iframe or full navigation without changing
the child's own behavior.
