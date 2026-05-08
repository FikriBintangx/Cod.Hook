const { chromium } = require('playwright');
const path = require('path');
const logger = require('./utils/logger');
const { delay } = require('./utils/delay');

const SESSION_DIR = path.join(__dirname, '../.session');

async function searchMarketplace(keyword, options = {}) {
  const { maxListings = 20, retries = 3 } = options;
  logger.info(`🔍 Searching for "${keyword}"...`);

  let context;
  try {
    context = await chromium.launchPersistentContext(SESSION_DIR, {
      headless: false, // Keep false for stability
      channel: 'chrome',
      viewport: { width: 1280, height: 800 },
    });
  } catch (e) {
    context = await chromium.launchPersistentContext(SESSION_DIR, { headless: false });
  }

  const page = context.pages().length > 0 ? context.pages()[0] : await context.newPage();

  try {
    let attempt = 0;
    let loaded = false;

    while (attempt < retries && !loaded) {
      try {
        const searchUrl = `https://www.facebook.com/marketplace/search/?query=${encodeURIComponent(keyword)}&exact=false`;
        await page.goto(searchUrl, { waitUntil: 'networkidle', timeout: 60000 });
        
        // Check for checkpoint
        if (page.url().includes('checkpoint') || (await page.content()).includes('unusual activity')) {
          logger.error('⛔ Checkpoint detected! Stopping scrape.');
          return [];
        }

        loaded = true;
      } catch (e) {
        attempt++;
        logger.warn(`⚠️ Load failed (attempt ${attempt}/${retries}). Retrying...`);
        await delay(3000, 5000);
      }
    }

    if (!loaded) throw new Error('Failed to load Marketplace after retries');

    await delay(3000, 5000);

    logger.info('🖱️ Simulating human behavior (random scrolls)...');
    for (let i = 0; i < 3; i++) {
      await page.mouse.move(Math.random() * 500, Math.random() * 500);
      await page.evaluate(() => window.scrollBy(0, Math.random() * 800 + 400));
      await delay(2000, 4000);
    }

    logger.info('🧪 Extracting listings with robust locators...');
    const listings = await page.evaluate((max) => {
      const results = [];
      // Look for links that contain /marketplace/item/ which is the most stable identifier
      const items = Array.from(document.querySelectorAll('a[href*="/marketplace/item/"]'));
      
      // Get unique items
      const uniqueItems = [];
      const seenUrls = new Set();
      
      for (const item of items) {
        const url = item.getAttribute('href').split('?')[0];
        if (!seenUrls.has(url)) {
          seenUrls.add(url);
          uniqueItems.push(item);
        }
        if (uniqueItems.length >= max) break;
      }

      uniqueItems.forEach(item => {
        try {
          const textContent = item.innerText || '';
          const lines = textContent.split('\n').filter(l => l.trim() !== '');
          
          // Heuristic for FB Marketplace grid layout
          // Usually Price is the first or most prominent number
          const price = lines.find(l => l.includes('Rp') || /[\d.,]{4,}/.test(l)) || 'N/A';
          const title = lines.find(l => l.length > 8 && !l.includes('Rp')) || 'N/A';
          const location = lines.find(l => l.length < 30 && l.length > 3 && !l.includes('Rp') && l !== title) || 'N/A';
          
          const img = item.querySelector('img');
          const imageUrl = img ? img.src : '';
          const url = 'https://www.facebook.com' + item.getAttribute('href').split('?')[0];

          results.push({
            title,
            price,
            location,
            imageUrl,
            url,
            rawText: textContent
          });
        } catch (e) {}
      });
      return results;
    }, maxListings);

    logger.info(`✅ Successfully extracted ${listings.length} listings.`);
    return listings;

  } catch (error) {
    logger.error(`❌ Search fatal error: ${error.message}`);
    return [];
  } finally {
    await context.close();
  }
}

if (require.main === module) {
  const keyword = process.argv[2] || 'iphone 15';
  searchMarketplace(keyword).then(results => {
    const fs = require('fs');
    fs.writeFileSync('last_search.json', JSON.stringify(results, null, 2));
    logger.info('💾 Results saved to last_search.json');
  });
}

module.exports = { searchMarketplace };
