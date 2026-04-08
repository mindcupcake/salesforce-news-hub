# 🚀 Quick Deploy Guide

## Deploy to Vercel in 3 Steps

### Step 1: Initialize Git Repository

```bash
cd salesforce-news-hub
git init
git add .
git commit -m "Initial commit: Salesforce Intelligence Hub"
```

### Step 2: Push to GitHub

Create a new repository on [github.com](https://github.com/new), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/salesforce-news-hub.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Vercel

**Option A: Via Vercel Dashboard (Recommended)**
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Deploy"
5. ✅ Done! Your site is live

**Option B: Via Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

---

## Test Locally First

```bash
# Method 1: Direct file open
open index.html

# Method 2: Python server
python3 -m http.server 8000
# Visit: http://localhost:8000

# Method 3: PHP server
php -S localhost:8000
# Visit: http://localhost:8000
```

---

## Post-Deployment

After deployment, your app will be available at:
```
https://your-project-name.vercel.app
```

### Customize Domain (Optional)
1. Go to Vercel Dashboard
2. Select your project
3. Settings → Domains
4. Add custom domain

### Set Up Auto-Deploy
- Every push to `main` branch automatically deploys
- Pull requests create preview deployments
- No additional configuration needed!

---

## Environment Variables (Future Use)

If you add API keys later:

1. Vercel Dashboard → Settings → Environment Variables
2. Add variables:
   - `TWITTER_API_KEY`
   - `NEWS_API_KEY`
   - etc.

---

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Pages Alternative](https://pages.github.com/)
- Check README.md for troubleshooting

---

**Estimated Deploy Time:** 2-3 minutes ⚡
