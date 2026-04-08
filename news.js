// Vercel Serverless Function to fetch RSS feeds
// This runs server-side to avoid CORS issues

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { feed, category } = req.query;

    if (!feed) {
        return res.status(400).json({ error: 'Feed URL is required' });
    }

    try {
        // Use RSS2JSON API to parse feeds
        const rss2jsonUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed)}`;

        const response = await fetch(rss2jsonUrl);

        if (!response.ok) {
            throw new Error(`RSS2JSON API returned ${response.status}`);
        }

        const data = await response.json();

        if (data.status !== 'ok') {
            throw new Error('RSS feed parsing failed');
        }

        // Format the response
        const articles = data.items.slice(0, 10).map(item => ({
            title: item.title,
            description: stripHtml(item.description || item.content || '').substring(0, 200) + '...',
            link: item.link,
            pubDate: item.pubDate,
            source: data.feed.title,
            category: category || 'general',
            image: extractImage(item)
        }));

        return res.status(200).json({
            success: true,
            articles: articles,
            source: data.feed.title
        });

    } catch (error) {
        console.error('Error fetching RSS feed:', error);
        return res.status(500).json({
            success: false,
            error: error.message,
            articles: []
        });
    }
}

// Helper function to strip HTML tags
function stripHtml(html) {
    return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
}

// Helper function to extract image from RSS item
function extractImage(item) {
    // Try thumbnail
    if (item.thumbnail) return item.thumbnail;

    // Try enclosure
    if (item.enclosure?.link) return item.enclosure.link;

    // Try to extract from description
    const content = item.description || item.content || '';
    const imgMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (imgMatch && imgMatch[1]) return imgMatch[1];

    // Try media content
    if (item['media:content']?.url) return item['media:content'].url;
    if (item['media:thumbnail']?.url) return item['media:thumbnail'].url;

    return null;
}
