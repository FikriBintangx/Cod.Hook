# FB Marketplace Hunter Scraper

Semi-automated tool to track iPhone listings in Jabodetabek with Telegram alerts.

## Features
- **Persistent Session**: Log in once, stay logged in.
- **Anti-Detection**: Human-like scrolling, random delays, and stealth headers.
- **Smart Deduplication**: Only notifies for new listings (uses Redis or Local JSON).
- **Telegram Alerts**: Instant notification for items matching your price criteria.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   npx playwright install chromium
   ```

2. **Configuration**:
   Edit `.env` at the root or create one in `apps/scraper`:
   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   REDIS_URL=redis://localhost:6379  # Optional, falls back to local_db.json
   SCRAPE_INTERVAL_MS=300000        # 5 minutes
   ```

3. **Running**:
   ```bash
   npm run dev
   ```

## Initial Login
The first time you run the script, a browser window will open.
1. **Login to Facebook manually** in that window.
2. Once logged in, the script will automatically save your session to the `.session/` folder.
3. Subsequent runs will use this session and can be run in headless mode if desired (change `headless: true` in `src/index.ts`).

## Customizing Search
Edit `src/utils/config.ts` to add or remove search queries and price ranges.
