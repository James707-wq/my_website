# Deployment Guide — Anniversary Website

This is a **static website** with no backend requirements. Deploy it anywhere static hosting is available. Choose the platform that best suits your needs.

---

## Quick Deployment Comparison

| Platform | Setup Time | Cost | Custom Domain | Best For |
|----------|-----------|------|----------------|----------|
| **GitHub Pages** | 5 min | Free | ✅ Free | Simple, version control |
| **Netlify** | 3 min | Free | ✅ Free | Drag-and-drop ease, CLI |
| **Vercel** | 3 min | Free | ✅ Free | Nextjs-ready, fast |
| **Firebase Hosting** | 10 min | Free tier | ✅ Yes | Google ecosystem |
| **Traditional Host** | Varies | $5-15/mo | ✅ Yes | Full control, cPanel |

---

## 1️⃣ **GitHub Pages** (Easiest for GitHub Users)

### Setup Steps:

1. **Create a GitHub repository:**
   - Go to [github.com/new](https://github.com/new)
   - Name it (e.g., `anniversary-website`)
   - Choose Public
   - Click **Create repository**

2. **Push your files:**
   ```bash
   cd c:\anniversary_prototype
   git init
   git add .
   git commit -m "Initial commit: anniversary website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/anniversary-website.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages** (left sidebar)
   - **Source:** Select `main` branch, `/` (root) folder
   - Click **Save**

4. **Your site is live at:**
   ```
   https://YOUR_USERNAME.github.io/anniversary-website
   ```

### Custom Domain (Optional):
   - In **Settings → Pages → Custom domain**, enter your domain (e.g., `brent-lorraine.com`)
   - Update your domain DNS settings to point to GitHub's servers (GitHub provides instructions)

---

## 2️⃣ **Netlify** (Fastest & Most User-Friendly)

### Option A: Drag & Drop (Simplest)

1. Go to [netlify.com](https://netlify.com)
2. Sign up or log in
3. **Drag the entire `anniversary_prototype` folder** into the Netlify dashboard
4. Your site deploys instantly! 🚀

**Your URL:** `https://random-name.netlify.app`

### Option B: Via Git (Recommended for Updates)

1. Push your project to GitHub (see GitHub Pages steps 1-2)
2. Go to [netlify.com](https://netlify.com) → **New site from Git**
3. Select **GitHub** → authorize → select your repository
4. **Build settings:**
   - Build command: *(leave empty — it's static)*
   - Publish directory: `.` (root folder)
5. Click **Deploy site**

### Custom Domain:
   - In **Site settings → Domain management**, add your custom domain
   - Update DNS records (Netlify provides step-by-step guide)

---

## 3️⃣ **Vercel** (For Next.js-Ready Future)

### Option A: Via CLI (Fastest)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd c:\anniversary_prototype
   vercel
   ```

3. Follow prompts (confirm folder, project name, etc.)

### Option B: Via Git

1. Push to GitHub (see GitHub Pages steps)
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Select your GitHub repository
4. Click **Import** → **Deploy**

**Your URL:** `https://anniversary-website.vercel.app`

---

## 4️⃣ **Firebase Hosting** (Google Integration)

### Setup Steps:

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Log in to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   cd c:\anniversary_prototype
   firebase init hosting
   ```
   - Choose **Use an existing project** or **Create a new project**
   - When asked for public directory: enter `.` (or create a `public/` folder and copy files there)
   - Rewrite rules for SPA? **No** (it's static)

4. Deploy:
   ```bash
   firebase deploy
   ```

**Your URL:** `https://your-project-name.web.app`

---

## 5️⃣ **Traditional Web Host** (Shared/VPS Hosting)

For providers like **Bluehost, GoDaddy, HostGator, SiteGround**, etc.

### Upload via FTP/SFTP:

1. Get FTP credentials from your hosting provider
2. Use an FTP client (e.g., FileZilla):
   - Connect to your host's FTP server
   - Upload all files from `anniversary_prototype` to `public_html/` or your web root
3. Visit your domain — done!

### Upload via cPanel File Manager:
1. Log in to cPanel
2. Open **File Manager**
3. Navigate to `public_html/`
4. Upload all files from your `anniversary_prototype` folder

---

## 🔧 Pre-Deployment Checklist

Before deploying, verify these items:

- [ ] **Replace placeholder images** — Add real photos to `assets/images/`
  - Update `img src=` attributes in `index.html` if filenames differ
- [ ] **Replace music file** — Ensure `assets/music/perfect.mp3` is your chosen song
- [ ] **Update content** — Check all names, dates, and text in `index.html`
- [ ] **Test locally** — Open `index.html` in a browser; test all features:
  - Countdown timer works
  - Gallery lightbox opens
  - Quiz functions
  - Guestbook saves entries
  - Music player plays
  - Surprise button triggers
  - Dark/light theme toggle works
- [ ] **Check SEO** — Update meta tags in `<head>`:
  ```html
  <meta name="description" content="Celebrate Brent and Lorraine's 1st anniversary...">
  ```
- [ ] **Mobile test** — Open on a phone/tablet; verify responsive layout

---

## 📱 **Production Optimization**

### Minify CSS & JS (Optional but Recommended):

1. **Minify CSS:**
   - Use [CSS Minifier](https://www.minifier.org/)
   - Replace `css/style.css` with minified version OR use inline in `<style>` tag

2. **Minify JS:**
   - Use [JavaScript Minifier](https://www.minifier.org/)
   - Minify all files in `js/` folder

3. **Image Optimization:**
   - Use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
   - Compress images before uploading to `assets/images/`

4. **Audio Optimization:**
   - Ensure `perfect.mp3` is compressed (< 3MB recommended)
   - Use [Audio Converter](https://convertio.co/mp3-converter/) to optimize bitrate

### Add Analytics (Optional):

**Google Analytics:**
```html
<!-- Add to <head> before closing tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```
Replace `GA_MEASUREMENT_ID` with your Google Analytics ID.

---

## 🔐 **HTTPS & Security**

All recommended platforms provide **free HTTPS by default**:
- ✅ GitHub Pages
- ✅ Netlify
- ✅ Vercel
- ✅ Firebase Hosting
- ✅ Most traditional hosts (included)

Your site will have a green 🔒 lock icon in browsers.

---

## 🌐 **Custom Domain Setup**

After deploying, you can add a custom domain (e.g., `brent-lorraine.com`):

1. **Register a domain** at:
   - [Namecheap](https://namecheap.com)
   - [Google Domains](https://domains.google)
   - [GoDaddy](https://godaddy.com)
   - Any registrar

2. **Point domain to your host:**
   - GitHub Pages: Add DNS `A` and `CNAME` records (GitHub provides)
   - Netlify/Vercel: Add `CNAME` record pointing to your deployment URL
   - Traditional host: Update nameservers or DNS records

3. **Wait for DNS propagation** (can take 24-48 hours)

---

## 📊 **Post-Deployment Checklist**

After deployment:

- [ ] Visit your live URL in a browser
- [ ] Test all interactive features on desktop
- [ ] Test on mobile phone (iOS & Android)
- [ ] Check that images load
- [ ] Verify music player works
- [ ] Test guestbook save/load (uses browser localStorage)
- [ ] Monitor analytics if enabled

---

## ⚡ **Recommended: Netlify**

**For most users, Netlify is the best choice:**
- ✅ Easiest setup (drag & drop)
- ✅ Free forever (no credit card required)
- ✅ Free custom domain
- ✅ Automatic HTTPS
- ✅ Free analytics
- ✅ One-click rollback if needed

---

## 🚀 **Quick Start (Netlify)**

```bash
# Option 1: Drag & Drop
# 1. Go to netlify.com
# 2. Drag c:\anniversary_prototype folder into dashboard
# 3. Done! ✅

# Option 2: Via CLI
npm install -g netlify-cli
cd c:\anniversary_prototype
netlify deploy --prod
```

---

## ❓ **Troubleshooting**

**"My site shows 404 after deployment"**
- Ensure `index.html` is in the root folder
- Check that your publish/source directory is correct

**"Images/music not loading"**
- Verify paths are relative (e.g., `assets/images/photo.jpg` not `/assets/images/photo.jpg`)
- Check file permissions on the server

**"My custom domain isn't working"**
- DNS propagation can take 24-48 hours
- Verify DNS records were entered correctly
- Check your registrar's documentation for your hosting platform

**"Guestbook entries disappearing"**
- Normal — `localStorage` is per-browser. Entries don't sync across devices/browsers
- For persistent data, you'd need a backend database

---

## 📞 **Support**

- **Netlify Docs:** https://docs.netlify.com
- **Vercel Docs:** https://vercel.com/docs
- **GitHub Pages Docs:** https://docs.github.com/en/pages
- **Firebase Hosting Docs:** https://firebase.google.com/docs/hosting

---

**Happy deploying! 🎉 Share your anniversary site with the world!**
