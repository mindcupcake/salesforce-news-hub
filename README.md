# Salesforce Intelligence Hub

A modern, real-time news aggregation platform for everything Salesforce. Built with vanilla JavaScript and designed for instant deployment on Vercel.

## Features

✨ **Real-Time Aggregation**
- Salesforce official blogs and announcements
- Tech news coverage (TechCrunch, The Verge, Bloomberg)
- Community updates and developer resources
- Social media highlights (Twitter/X)

📊 **Smart Analytics**
- Live article counts by category
- Filter by source type
- Last updated timestamp
- Automatic refresh capability

🎨 **Modern UI**
- Clean, Apple/Notion-inspired design
- Responsive card-based layout
- Smooth animations and transitions
- Mobile-friendly interface

⚡ **Performance**
- No framework overhead
- Fast loading times
- RSS2JSON API integration
- Efficient caching

## Quick Deploy to Vercel

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI (if not already installed)
npm install -g vercel

# Navigate to project directory
cd salesforce-news-hub

# Deploy
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? Select your account
- Link to existing project? **No**
- Project name? **salesforce-news-hub** (or your choice)
- Directory? **./** (root)
- Override settings? **No**

### Option 2: Deploy via Vercel Dashboard

1. Push this code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

Done! Your app will be live at `https://your-project-name.vercel.app`

## Local Development

Simply open `index.html` in your browser:

```bash
# Option 1: Direct file open
open index.html

# Option 2: Using Python simple server
python3 -m http.server 8000
# Then visit http://localhost:8000

# Option 3: Using PHP
php -S localhost:8000
# Then visit http://localhost:8000
```

## Project Structure

```
salesforce-news-hub/
├── index.html          # Main HTML file
├── app.js              # JavaScript logic
├── vercel.json         # Vercel configuration
└── README.md           # This file
```

## How It Works

1. **News Aggregation**: Uses RSS2JSON API to fetch RSS feeds from various sources
2. **Mock Data**: Includes sample news items to ensure content always displays
3. **Filtering**: Client-side filtering by category (Official, Tech, Community, Social)
4. **Refresh**: Manual refresh button to fetch latest updates
5. **Responsive**: Tailwind CSS for mobile-first responsive design

## Customization

### Adding New News Sources

Edit `app.js` and update the `NEWS_SOURCES` object:

```javascript
const NEWS_SOURCES = {
    salesforceBlogs: [
        'https://www.salesforce.com/blog/rss/',
        'https://your-custom-feed.com/rss'  // Add here
    ],
    // ... more sources
};
```

### Changing Colors

The app uses Tailwind CSS. Update colors in `index.html`:

```html
<!-- Primary color: bg-blue-600 → bg-purple-600 -->
<!-- Success color: text-green-600 → text-emerald-600 -->
```

### Update Frequency

To add auto-refresh, add to `app.js`:

```javascript
// Auto-refresh every 5 minutes
setInterval(() => {
    loadNews();
}, 5 * 60 * 1000);
```

## API Limits

The app uses RSS2JSON free tier which has:
- 10,000 requests/day
- 5 requests/second

For production use, consider:
1. Upgrading RSS2JSON plan
2. Building your own RSS parser backend
3. Using Vercel Serverless Functions for caching

## Extending with Serverless Functions

For enhanced functionality, add Vercel Serverless Functions:

1. Create `api/` directory
2. Add Node.js functions for custom parsing
3. Update `app.js` to call `/api/news` instead

Example structure:
```
api/
├── news.js          # Aggregates all sources
├── official.js      # Salesforce official only
└── twitter.js       # Twitter API integration
```

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive

## Technologies

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first styling
- **Vanilla JavaScript**: No framework dependencies
- **RSS2JSON**: RSS feed parsing
- **Vercel**: Static hosting & deployment

## Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] Twitter/X API integration
- [ ] Bookmark/save articles
- [ ] Email digest subscriptions
- [ ] Dark mode toggle
- [ ] Search functionality
- [ ] Advanced filtering options
- [ ] Export to PDF/CSV

## Troubleshooting

**Q: News not loading?**
- Check console for CORS errors
- RSS2JSON API might be rate-limited
- Try refreshing after a few seconds

**Q: Mock data showing instead of real news?**
- RSS2JSON free tier has limits
- Feeds might be temporarily unavailable
- Check network tab for failed requests

**Q: Vercel deployment fails?**
- Ensure `vercel.json` is present
- Check file paths are correct
- Try deploying from root directory

## License

MIT License - feel free to use and modify for your needs.

## Support

For issues or questions:
- Open a GitHub issue
- Check Vercel documentation
- Review RSS2JSON API docs

---

Built with ⚡ for the Salesforce community
