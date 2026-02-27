const axios = require('axios');

async function fetchRankings(domain, keywords) {
  // Mock Implementation for MVP
  // In production, this would call SerpApi or similar service
  const results = [];

  for (const keyword of keywords) {
    const position = Math.floor(Math.random() * 100) + 1;
    const isTop10 = position <= 10;

    results.push({
      keyword,
      position: position,
      ranking_url: `https://${domain}/page-${keyword.replace(/\s+/g, '-')}`,
      page_title: `Page about ${keyword}`,
      snippet: `This is a snippet for ${keyword} on ${domain}`,
      competitors: [
        { position: 1, url: 'https://competitor1.com', title: 'Competitor 1 Title', domain: 'competitor1.com' },
        { position: 2, url: 'https://competitor2.com', title: 'Competitor 2 Title', domain: 'competitor2.com' },
        { position: 3, url: 'https://competitor3.com', title: 'Competitor 3 Title', domain: 'competitor3.com' }
      ],
      status: 'found'
    });
  }

  return results;
}

module.exports = { fetchRankings };
