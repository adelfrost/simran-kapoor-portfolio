# Site Owner's Guide — Editing Your Website

This guide explains how to update your website yourself, with no coding. Everything is done from the admin area called **Zavi**.

---

## 1. Logging in

1. Go to **`/zavi`** on your site (e.g. `https://your-site.com/zavi`).
2. Enter your email and password.
3. You'll land on the **Dashboard**.

**Default login:** `admin@zavi.build` / `zavi2026` — please change this the first time you log in (see "Your account" below).

Forgot your password? On the login screen click **Forgot password?**, enter your email, and you'll get a reset link to set a new one.

---

## 2. The Dashboard

The Dashboard has two parts:

- **Edit Live Site — Diana Ramirez** → opens the content manager for your main website. This is what you'll use most.
- **Your Sites** → the block-based builder for creating extra standalone pages or exporting a site as HTML.

Top menu: **Dashboard · Live Site · Users · Account · Logout**.

---

## 3. Editing your website content

Click **"Edit Live Site"** (or **Live Site** in the top menu). You'll see a sidebar listing every part of the site:

| Section | What you can change |
|---------|---------------------|
| **Theme & SEO** | Site title, browser/search description, social-share image, and brand colors |
| **Navigation** | Menu links and the "Let's connect" button |
| **Hero** | The big intro: headline lines, tagline, stats, availability text, and the background videos |
| **Ticker** | The scrolling keyword strip |
| **About** | Your story, the quote, your photo, and the career timeline |
| **Expertise** | The six skill cards |
| **Work** | Project cards (title, description, tags, images, video links, hover reels) |
| **Films** | The campaign-film grid and their YouTube links |
| **Partnerships** | The partner lists and notes |
| **Contact** | The contact message, buttons (email/WhatsApp), and details |
| **Footer** | Copyright and tagline |
| **Pages** | Add or remove extra pages |
| **Media Library** | All your photos and videos |

### To make a change
1. Click a section in the sidebar.
2. Edit the fields (type into the boxes, pick colors, toggle switches).
3. Lists (like projects or timeline entries) have **Add**, **Remove**, and **reorder** controls.
4. Click **Save** (top right). You'll see a "Saved" confirmation.
5. Open the live site (or the **View site** link) and refresh to see your changes.

---

## 4. Changing photos and videos

Anywhere you can set an image or video, you'll see a media field with three options:

- **Choose from library** — pick from photos/videos already uploaded.
- **Upload** — add a new file from your computer (images and videos supported).
- **URL** — paste a link to an image or video hosted elsewhere.

Tip: for best performance, keep uploaded videos short and reasonably sized. The hero background videos work best as landscape clips.

---

## 5. Adding, reordering, or deleting pages

1. In the content manager, open **Pages**.
2. **Add a page** — give it a name and a web address (e.g. `services`), then add its content.
3. Toggle **visible** to show or hide it in the menu.
4. Drag to reorder, or delete pages you no longer need.
5. Save. A new page appears at `/your-page-address`.

---

## 6. Your account & users

- **Account** (top menu) — change your own email and password.
- **Users** — add other people who can edit the site, set their role, or reset their password. (Available to admins.)

---

## 7. Publishing your changes

How your saved changes go live depends on how the site is hosted:

- **If you edit on your own computer** (local development): changes show immediately on refresh.
- **If the site is hosted on Vercel/Netlify:** the live site shows the content from the last publish. To publish new edits, your developer (or an automated deploy) needs to push the updated content. If you want to edit directly on the live site and have it stick, ask your developer to enable persistent storage (e.g. Vercel Blob).

---

## Quick reference

| I want to… | Go to |
|------------|-------|
| Change the headline or tagline | Live Site → **Hero** |
| Replace my photo | Live Site → **About** → photo field → Upload |
| Add a project | Live Site → **Work** → Add |
| Update a campaign film link | Live Site → **Films** |
| Change brand colors | Live Site → **Theme & SEO** |
| Update contact details | Live Site → **Contact** |
| Add a new page | Live Site → **Pages** → Add |
| Change my password | **Account** |
| Add another editor | **Users** |
