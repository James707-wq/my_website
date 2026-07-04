# Anniversary Website — Brent & Lorraine

A responsive, elegant anniversary website celebrating Brent and Lorraine's 1st Anniversary (July 5, 2026).

## Project Structure

anniversary-website/

- `index.html` — Single-page site with all sections and accessibility attributes.
- `css/style.css` — Styles with glassmorphism, animations, and dark mode.
- `js/` — JavaScript modules:
  - `main.js` — Core interactions: timeline reveal, reasons, quiz, guestbook, theme, surprise, counters.
  - `countdown.js` — Countdown timer to July 5, 2026 12:00 AM (PHT).
  - `gallery.js` — Lightbox behavior for gallery items.
  - `confetti.js` — Confetti generator (exposed as `window.createConfetti`).
  - `music.js` — Music toggle binding to `assets/music/perfect.mp3`.
- `assets/images/` — Image placeholders (add your images here).
 - `assets/music/perfect.mp3` — Replace with your chosen MP3. Filename referenced in `index.html`.
- `assets/icons/` — Optional icons.

## Features

- Hero with animated countdown (Philippine Time)
- Love story timeline with scroll reveal
- Responsive masonry-style gallery with lightbox
- 50 animated "Reasons Why I Love You" cards
- Memories, Love Letter with typing animation
- Music player (autoplay OFF)
- Love counter (days/hours/minutes/seconds together)
- Surprise button: confetti, hearts, fireworks message
- Future dreams, Couple quiz, Guestbook (saved in `localStorage`)
- Floating love notes, falling hearts, dark/light theme toggle, accessible labels
- Easter egg: type `IloveyouLorraine` (case-insensitive) to trigger full-screen heart message

## How to edit content

- Change names, dates and text in `index.html`.
- Update the letter in `js/main.js` (`loveLetter` variable).
- Replace gallery placeholders by adding images to `assets/images/` and swapping the markup in the gallery grid.
 - Change the song by replacing `assets/music/perfect.mp3` with your MP3 and keeping the same filename.

## Local testing

1. Open `index.html` in a browser (double-click or `Live Server` extension in VS Code).
2. Test interactive features: guestbook, quiz, surprise button, theme toggle, music player.

## Deployment

This is a static site. Deploy to any static hosting:

- GitHub Pages:
  1. Create a repo and push this folder.
  2. In repo settings enable GitHub Pages (select `main` branch / `/` root).

- Netlify:
  1. Drag & drop the folder in Netlify Dashboard or connect your Git repo.
  2. Publish — no build required.

- Vercel:
  1. `vercel` CLI or connect repository and deploy.

- Firebase Hosting:
  1. `firebase init hosting` → select `public` (or point to this folder) → `firebase deploy`.

## Accessibility & SEO

- Semantic sections, `aria-labels`, and live regions used where appropriate.
- Replace `alt` attributes for images when adding real photos.

## Notes & Next Steps

- Replace placeholder images and music with real assets in `assets/`.
- Optionally convert to a React/Next.js project for CMS integration or server-side rendering.

If you'd like, I can:
- Replace gallery placeholders with uploaded photos.
- Convert this scaffold into a React + Next.js app.
- Add deployment CI config for Netlify/Vercel.

Enjoy — and happy anniversary to Brent & Lorraine! ❤️
