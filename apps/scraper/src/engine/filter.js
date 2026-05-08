/**
 * Normalized Price Parser
 * Handles: "7 jt", "7.000.000", "7000k", "Rp 7.000.000"
 */
function normalizePrice(priceStr) {
  if (!priceStr || priceStr === 'N/A') return null;
  
  let clean = priceStr.toLowerCase().replace(/rp/g, '').trim();
  
  // Handle "jt" (juta)
  if (clean.includes('jt')) {
    const val = parseFloat(clean.replace('jt', '').replace(',', '.'));
    return Math.floor(val * 1000000);
  }
  
  // Handle "k" (thousands)
  if (clean.includes('k')) {
    const val = parseFloat(clean.replace('k', '').replace(',', '.'));
    return Math.floor(val * 1000);
  }
  
  // Default: strip all non-numeric
  const numeric = clean.replace(/[^0-9]/g, '');
  return parseInt(numeric) || null;
}

/**
 * Smart Filtering and Scoring Engine
 */
function filterListings(listings, criteria) {
  const {
    maxPrice,
    mustContain = [],
    blacklist = [],
    minScore = 0
  } = criteria;

  // Track unique URLs to avoid duplicates
  const seenUrls = new Set();

  const results = listings.map(item => {
    // Duplicate detection
    if (seenUrls.has(item.url)) return null;
    seenUrls.add(item.url);

    let score = 50; // Base score
    const reasons = [];

    // 1. Price Normalization & Scoring
    const price = normalizePrice(item.price);

    if (price && maxPrice) {
      if (price > maxPrice) {
        score -= 40;
        reasons.push(`Price Rp${price.toLocaleString()} > target Rp${maxPrice.toLocaleString()}`);
      } else if (price < maxPrice * 0.4) {
        score -= 20; // Possibly fake/too cheap
        reasons.push('Price suspiciously low (possible clickbait)');
      } else {
        const dealFactor = (maxPrice - price) / maxPrice;
        if (dealFactor > 0.15) {
          score += 25;
          reasons.push('Excellent price deal');
        }
      }
    } else if (!price) {
      score -= 10;
      reasons.push('Invalid price format');
    }

    // 2. Keyword Matching (Regex for Typos/Variations)
    const combinedText = (item.title + ' ' + (item.rawText || '')).toLowerCase();
    
    // Pattern generator for common typos (e.g., ibox -> i[\\s-]*box|ibox|ibx)
    const getPattern = (kw) => {
      if (kw.toLowerCase() === 'ibox') return /i[\s-]*box|ibox|ibx|iboc/i;
      return new RegExp(kw, 'i');
    };

    mustContain.forEach(kw => {
      const pattern = getPattern(kw);
      if (pattern.test(combinedText)) {
        score += 20;
        reasons.push(`Matched required: ${kw}`);
      } else {
        score -= 15;
        reasons.push(`Missing: ${kw}`);
      }
    });

    blacklist.forEach(kw => {
      const pattern = getPattern(kw);
      if (pattern.test(combinedText)) {
        score -= 100;
        reasons.push(`BLACKLISTED: ${kw}`);
      }
    });

    // 3. Metadata Quality
    if (!item.imageUrl) {
      score -= 20;
      reasons.push('No image');
    }

    // Normalize score
    score = Math.max(0, Math.min(100, score));

    return {
      ...item,
      normalizedPrice: price,
      score,
      reasons,
      isMatch: score >= minScore
    };
  }).filter(item => item !== null && item.isMatch);

  return results.sort((a, b) => b.score - a.score);
}

module.exports = { filterListings, normalizePrice };
