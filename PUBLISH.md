# 🚀 Publishing Your Salesforce Intelligence Hub

## Quick Publish Guide

### Step 1: Push to GitHub

After creating a repo on [github.com/new](https://github.com/new), run these commands:

```bash
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/salesforce-news-hub.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

**Method A: Via Dashboard (Easiest)**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select your `salesforce-news-hub` repository
4. Click "Deploy"
5. ✅ Done! Your site will be live in ~1 minute

**Method B: Via CLI**

```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Deploy
vercel

# For production deployment
vercel --prod
```

### Step 3: Your Live URL

After deployment, you'll get a URL like:
```
https://salesforce-news-hub.vercel.app
```

Or with a custom name:
```
https://your-custom-name.vercel.app
```

---

## Custom Domain (Optional)

Want a custom domain like `salesforce-intelligence.com`?

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Update DNS records (Vercel provides instructions)
4. SSL automatically enabled

---

## Environment Variables (Future)

If you add API keys later:

1. Vercel Dashboard → Settings → Environment Variables
2. Add:
   - `TWITTER_API_KEY`
   - `NEWS_API_KEY`
   - etc.

---

## Auto-Deploy Setup

Once connected to GitHub:
- ✅ Every push to `main` → automatic deployment
- ✅ Pull requests → preview deployments
- ✅ Rollback to any previous version

---

## Analytics (Optional)

Enable Vercel Analytics:
1. Vercel Dashboard → Your Project → Analytics
2. Click "Enable"
3. Get visitor stats, page views, performance metrics

---

## Troubleshooting

**Q: Build fails?**
- Check Vercel logs in dashboard
- Ensure `vercel.json` is present
- Try local build first

**Q: RSS feeds not loading?**
- RSS2JSON free tier has limits (10K requests/day)
- Consider upgrading or building custom backend

**Q: Images not loading?**
- Check browser console for CORS errors
- Unsplash images should work fine
- Some RSS feeds may block external image access

---

## Performance Tips

1. **Enable Caching**: Add to `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600"
        }
      ]
    }
  ]
}
```

2. **Add Analytics**: Track user behavior

3. **Optimize Images**: Use Vercel Image Optimization

---

## Next Steps After Publishing

✅ Share your live URL on:
- LinkedIn
- Twitter/X
- Internal Slack channels
- Salesforce community forums

✅ Gather feedback and iterate

✅ Consider adding:
- Search functionality
- Bookmarking
- Email digests
- Dark/light mode toggle
- RSS feed export

---

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Issues](https://github.com/YOUR_USERNAME/salesforce-news-hub/issues)
- Check README.md for detailed docs

---

**Estimated Deploy Time:** 2-3 minutes ⚡

**Cost:** Free (Vercel Hobby plan)
