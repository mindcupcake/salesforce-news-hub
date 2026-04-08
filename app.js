// News sources configuration
const NEWS_SOURCES = {
    salesforceBlogs: [
        'https://www.salesforce.com/blog/rss/',
        'https://developer.salesforce.com/blogs/feed'
    ],
    techNews: [
        'https://techcrunch.com/tag/salesforce/feed/',
        'https://www.theverge.com/rss/search?q=salesforce'
    ],
    community: [
        'https://feeds.feedburner.com/SalesforceStack'
    ]
};

let allNews = [];
let currentFilter = 'all';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadNews();
});

function setupEventListeners() {
    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', () => {
        loadNews();
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            currentFilter = e.target.dataset.filter;
            updateActiveTab(e.target);
            filterNews();
        });
    });

    // Apply filter tab styles
    applyTabStyles();
}

function applyTabStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .filter-tab {
            background: transparent;
            color: var(--color-text-muted);
            border: none;
            border-bottom: 2px solid transparent;
            border-radius: 0;
        }
        .filter-tab:hover {
            color: var(--color-text);
            border-bottom-color: var(--color-text-muted);
        }
        .filter-tab.active {
            color: var(--color-accent);
            border-bottom-color: var(--color-accent);
        }
    `;
    document.head.appendChild(style);
}

function updateActiveTab(activeTab) {
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    activeTab.classList.add('active');
}

async function loadNews() {
    showLoading();
    allNews = [];
    resetImageTracking(); // Clear used images tracker

    try {
        // In a production environment, you'd call your API endpoints here
        // For now, we'll use a mock data approach and RSS2JSON service

        const newsPromises = [];

        // Salesforce Official Blogs
        newsPromises.push(
            fetchRSSFeed('https://www.salesforce.com/blog/rss/', 'official')
                .catch(err => {
                    console.error('Error fetching Salesforce blog:', err);
                    return [];
                })
        );

        // TechCrunch Salesforce
        newsPromises.push(
            fetchRSSFeed('https://techcrunch.com/tag/salesforce/feed/', 'tech')
                .catch(err => {
                    console.error('Error fetching TechCrunch:', err);
                    return [];
                })
        );

        // Also add some static demo data to ensure something shows
        newsPromises.push(Promise.resolve(getMockNews()));

        const results = await Promise.all(newsPromises);

        // Flatten and combine all news
        allNews = results.flat().filter(item => item !== null);

        // Sort by date (newest first)
        allNews.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

        hideLoading();

        if (allNews.length === 0) {
            showEmptyState();
        } else {
            updateStats();
            filterNews();
            updateLastUpdated();
        }

    } catch (error) {
        console.error('Error loading news:', error);
        showError('Failed to fetch news. Please try again later.');
    }
}

function extractImage(item) {
    // Try multiple ways to get an image from the RSS item

    // 1. Check for thumbnail
    if (item.thumbnail && item.thumbnail !== '') {
        console.log('Found thumbnail:', item.thumbnail);
        return item.thumbnail;
    }

    // 2. Check for enclosure (common in podcasts/media feeds)
    if (item.enclosure?.link && item.enclosure.link !== '') {
        console.log('Found enclosure:', item.enclosure.link);
        return item.enclosure.link;
    }

    // 3. Try to extract first image from description/content HTML
    const content = item.description || item.content || '';
    const imgMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (imgMatch && imgMatch[1]) {
        console.log('Found image in content:', imgMatch[1]);
        return imgMatch[1];
    }

    // 4. Check for media:content (RSS media namespace)
    if (item['media:content']?.url) {
        console.log('Found media:content:', item['media:content'].url);
        return item['media:content'].url;
    }

    // 5. Check for media:thumbnail
    if (item['media:thumbnail']?.url) {
        console.log('Found media:thumbnail:', item['media:thumbnail'].url);
        return item['media:thumbnail'].url;
    }

    console.log('No image found for:', item.title);
    return null;
}

// Track all used images globally to prevent duplicates
let usedImages = new Set();

function getFallbackImage(category, avoidDuplicates = true) {
    // Comprehensive fallback image pool (30+ unique images)
    const fallbackPools = {
        official: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop', // Data viz
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop', // Charts
            'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=400&fit=crop', // Office work
            'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=400&fit=crop', // Team meeting
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop', // Strategy
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop', // Business
            'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=400&fit=crop', // Professional
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=400&fit=crop'  // Corporate
        ],
        tech: [
            'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop', // Tech
            'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop', // Code
            'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop', // Laptop
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop', // Tech workspace
            'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=400&fit=crop', // AI/ML
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=400&fit=crop', // Data
            'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop', // Development
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=400&fit=crop'  // Tech abstract
        ],
        community: [
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop', // Team
            'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=400&fit=crop', // Collaboration
            'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=400&fit=crop', // Meeting
            'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=400&fit=crop', // Workshop
            'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=400&fit=crop', // Learning
            'https://images.unsplash.com/photo-1525130413817-d45c1d127c42?w=800&h=400&fit=crop', // Discussion
            'https://images.unsplash.com/photo-1552581234-26160f608093?w=800&h=400&fit=crop', // Teamwork
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop'  // Group work
        ],
        twitter: [
            'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=400&fit=crop', // Social
            'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=400&fit=crop', // Communication
            'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=400&fit=crop', // Mobile
            'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&h=400&fit=crop', // Trending
            'https://images.unsplash.com/photo-1579869847557-1f67382cc158?w=800&h=400&fit=crop', // Social media
            'https://images.unsplash.com/photo-1493612276216-ee3925520721?w=800&h=400&fit=crop', // Digital
            'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=800&h=400&fit=crop', // Connections
            'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=400&fit=crop'  // Network
        ]
    };

    const pool = fallbackPools[category] || fallbackPools.tech;

    if (!avoidDuplicates) {
        // Just return the first available image
        return pool[0];
    }

    // Find first image that hasn't been used yet
    for (let image of pool) {
        if (!usedImages.has(image)) {
            usedImages.add(image);
            return image;
        }
    }

    // If all images in category pool are used, try other categories
    const allImages = Object.values(fallbackPools).flat();
    for (let image of allImages) {
        if (!usedImages.has(image)) {
            usedImages.add(image);
            return image;
        }
    }

    // Last resort: return a unique image with timestamp to make it unique
    const uniqueImage = pool[0] + '&t=' + Date.now() + Math.random();
    usedImages.add(uniqueImage);
    return uniqueImage;
}

function resetImageTracking() {
    usedImages.clear();
}

async function fetchRSSFeed(feedUrl, category) {
    try {
        // Using RSS2JSON service (free tier has limits, but good for demo)
        const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;

        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Feed fetch failed');

        const data = await response.json();

        if (data.status !== 'ok') throw new Error('Feed parsing failed');

        return data.items.slice(0, 10).map(item => {
            const extractedImage = extractImage(item);
            let finalImage;

            if (extractedImage) {
                // Check if this image has already been used
                if (usedImages.has(extractedImage)) {
                    console.log('Duplicate image found from RSS, using fallback:', extractedImage);
                    finalImage = getFallbackImage(category);
                } else {
                    usedImages.add(extractedImage);
                    finalImage = extractedImage;
                }
            } else {
                finalImage = getFallbackImage(category);
            }

            return {
                title: item.title,
                description: stripHtml(item.description || item.content || '').substring(0, 200) + '...',
                link: item.link,
                pubDate: item.pubDate,
                source: data.feed.title,
                category: category,
                image: finalImage
            };
        });
    } catch (error) {
        console.error(`Error fetching ${feedUrl}:`, error);
        return [];
    }
}

function getMockNews() {
    // Mock data to ensure something displays
    const now = new Date();

    // Define unique mock images
    const mockImages = [
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop",
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=400&fit=crop",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop"
    ];

    // Track these images as used
    mockImages.forEach(img => usedImages.add(img));

    return [
        {
            title: "Salesforce Announces New AI-Powered Features for Service Cloud",
            description: "Salesforce unveils Einstein GPT integration across Service Cloud, enabling automated case resolution and intelligent routing capabilities...",
            link: "https://www.salesforce.com/blog/",
            pubDate: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
            source: "Salesforce Blog",
            category: "official",
            image: mockImages[0]
        },
        {
            title: "Dreamforce 2026: Key Takeaways and Product Launches",
            description: "The annual Salesforce developer conference showcased breakthrough innovations in AI, data cloud, and customer experience platforms...",
            link: "https://www.salesforce.com/dreamforce/",
            pubDate: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
            source: "TechCrunch",
            category: "tech",
            image: mockImages[1]
        },
        {
            title: "How to Build Custom Lightning Web Components: Community Guide",
            description: "A comprehensive walkthrough for developers looking to extend Salesforce capabilities with custom LWC components and modern JavaScript...",
            link: "https://developer.salesforce.com/docs/component-library/documentation/en/lwc",
            pubDate: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
            source: "Salesforce Developers",
            category: "community",
            image: mockImages[2]
        },
        {
            title: "Salesforce Q2 Earnings Beat Expectations, Stock Rises 8%",
            description: "The CRM giant reported strong quarterly results driven by AI adoption and enterprise cloud migration trends...",
            link: "https://investor.salesforce.com/financials/",
            pubDate: new Date(now - 12 * 60 * 60 * 1000).toISOString(),
            source: "Bloomberg",
            category: "tech",
            image: mockImages[3]
        },
        {
            title: "New Slack Integration Brings Salesforce Data into Conversations",
            description: "Salesforce and Slack deepen integration, allowing teams to access CRM data, update records, and trigger workflows directly from channels...",
            link: "https://www.salesforce.com/products/slack/overview/",
            pubDate: new Date(now - 18 * 60 * 60 * 1000).toISOString(),
            source: "Salesforce Blog",
            category: "official",
            image: mockImages[4]
        },
        {
            title: "Best Practices for Salesforce Data Migration in 2026",
            description: "Expert insights on planning and executing large-scale data migrations to Salesforce, covering tools, strategies, and common pitfalls...",
            link: "https://trailhead.salesforce.com/",
            pubDate: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
            source: "Salesforce Ben",
            category: "community",
            image: mockImages[5]
        }
    ];
}

function filterNews() {
    let filtered = allNews;

    if (currentFilter !== 'all') {
        filtered = allNews.filter(item => item.category === currentFilter);
    }

    // Show hero section only for "all" filter
    if (currentFilter === 'all' && filtered.length > 0) {
        createHeroSection(filtered[0]);
        displayNews(filtered.slice(1)); // Show remaining articles
    } else {
        clearHeroSection();
        displayNews(filtered);
    }
}

function createHeroSection(item) {
    const heroSection = document.getElementById('heroSection');
    const categoryColors = {
        official: '#0176D3',
        tech: '#16A34A',
        community: '#9333EA',
        twitter: '#0284C7'
    };

    const timeAgo = getTimeAgo(item.pubDate);

    heroSection.innerHTML = `
        <div class="hero-card rounded-lg overflow-hidden cursor-pointer group" onclick="window.location.href='${item.link}'">
            <div class="grid lg:grid-cols-2 gap-0">
                <div class="relative overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="hero-image w-full transition-transform duration-500 group-hover:scale-105">
                    <div class="absolute inset-0 gradient-overlay"></div>
                </div>
                <div class="p-8 lg:p-12 flex flex-col justify-center">
                    <div class="flex items-center space-x-3 mb-4">
                        <span class="badge px-3 py-1.5 rounded" style="background: ${categoryColors[item.category]}22; color: ${categoryColors[item.category]};">
                            ${item.category}
                        </span>
                        <span class="text-xs" style="color: var(--color-text-muted);">${timeAgo}</span>
                    </div>
                    <h2 class="text-4xl font-bold mb-4 leading-tight" style="color: var(--color-text);">
                        ${item.title}
                    </h2>
                    <p class="text-lg mb-6 leading-relaxed" style="color: var(--color-text-muted);">
                        ${item.description}
                    </p>
                    <div class="flex items-center justify-between">
                        <span class="text-sm font-medium" style="color: var(--color-text-muted);">${item.source}</span>
                        <div class="flex items-center space-x-2 text-sm font-semibold" style="color: var(--color-accent);">
                            <span>Read Analysis</span>
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    heroSection.classList.remove('hidden');
}

function clearHeroSection() {
    const heroSection = document.getElementById('heroSection');
    heroSection.innerHTML = '';
    heroSection.classList.add('hidden');
}

function displayNews(newsItems) {
    const grid = document.getElementById('newsGrid');
    grid.innerHTML = '';

    if (newsItems.length === 0 && currentFilter === 'all') {
        showEmptyState();
        return;
    }

    if (newsItems.length === 0) {
        grid.innerHTML = `<p class="col-span-3 text-center py-8" style="color: var(--color-text-muted);">No articles in this category</p>`;
        return;
    }

    hideEmptyState();

    newsItems.forEach(item => {
        const card = createNewsCard(item);
        grid.appendChild(card);
    });
}

function createNewsCard(item) {
    const card = document.createElement('div');
    card.className = 'news-card rounded overflow-hidden cursor-pointer group';

    const categoryColors = {
        official: '#0176D3',
        tech: '#16A34A',
        community: '#9333EA',
        twitter: '#0284C7'
    };

    const timeAgo = getTimeAgo(item.pubDate);

    card.innerHTML = `
        <div class="relative overflow-hidden">
            <img src="${item.image}"
                 alt="${item.title}"
                 class="card-image w-full transition-transform duration-500 group-hover:scale-105"
                 onerror="this.onerror=null; this.src='${getFallbackImage(item.category)}';">
        </div>
        <div class="p-6">
            <div class="flex items-center space-x-3 mb-3">
                <span class="badge px-2.5 py-1 rounded" style="background: ${categoryColors[item.category]}22; color: ${categoryColors[item.category]};">
                    ${item.category}
                </span>
                <span class="text-xs" style="color: var(--color-text-muted);">${timeAgo}</span>
            </div>
            <h3 class="text-xl font-bold mb-3 leading-tight line-clamp-3" style="color: var(--color-text);">
                ${item.title}
            </h3>
            <p class="text-sm mb-4 leading-relaxed line-clamp-3" style="color: var(--color-text-muted);">
                ${item.description}
            </p>
            <div class="flex items-center justify-between pt-4" style="border-top: 1px solid var(--color-border);">
                <span class="text-xs font-medium" style="color: var(--color-text-muted);">${item.source}</span>
                <div class="flex items-center space-x-1 text-sm font-medium transition-colors" style="color: var(--color-accent);">
                    <span>Read</span>
                    <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                </div>
            </div>
        </div>
    `;

    card.addEventListener('click', () => {
        window.location.href = item.link;
    });

    return card;
}

function updateStats() {
    const total = allNews.length;
    document.getElementById('totalCount').textContent = total;
}

function updateLastUpdated() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    document.getElementById('lastUpdated').textContent = `Updated at ${timeString}`;
}

function showLoading() {
    document.getElementById('loadingState').classList.remove('hidden');
    document.getElementById('newsGrid').classList.add('hidden');
    document.getElementById('emptyState').classList.add('hidden');
    document.getElementById('errorState').classList.add('hidden');
}

function hideLoading() {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('newsGrid').classList.remove('hidden');
}

function showEmptyState() {
    document.getElementById('emptyState').classList.remove('hidden');
    document.getElementById('newsGrid').classList.add('hidden');
}

function hideEmptyState() {
    document.getElementById('emptyState').classList.add('hidden');
}

function showError(message) {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('newsGrid').classList.add('hidden');
    document.getElementById('emptyState').classList.add('hidden');
    document.getElementById('errorState').classList.remove('hidden');
    document.getElementById('errorMessage').textContent = message;
}

// Utility functions
function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
            return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
        }
    }

    return 'Just now';
}

// Add line-clamp utility styles
const lineClampStyle = document.createElement('style');
lineClampStyle.textContent = `
    .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .line-clamp-3 {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
`;
document.head.appendChild(lineClampStyle);
