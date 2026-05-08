import TelegramBot from 'node-telegram-bot-api';
import axios from 'axios';
import { logger } from '../utils/logger.js';
import { MarketplaceListing } from '../types/index.js';

export class NotificationService {
  private tgBot: TelegramBot | null = null;
  private config: any = {};

  constructor(settings: any) {
    this.config = settings || {};
    
    // Initialize Telegram
    if (this.config.telegramBotToken && this.config.telegramChatId) {
      this.tgBot = new TelegramBot(this.config.telegramBotToken, { polling: false });
      logger.info('Telegram Bot initialized.');
    }
  }

  async sendNewListingAlert(item: MarketplaceListing) {
    const priceStr = `Rp ${item.price.toLocaleString('id-ID')}`;
    const profitStr = item.profit ? `Rp ${item.profit.toLocaleString('id-ID')}` : '0';
    
    let message = `🔥 *HUNTER HIT: ${item.title.toUpperCase()}*\n`;
    message += `───────────────────\n`;
    message += `💰 *HARGA:* \`${priceStr}\`\n`;
    message += `📈 *EST. PROFIT:* \`Rp ${profitStr}\`\n`;
    if (item.bh) message += `🔋 *BH:* \`${item.bh}%\`\n`;
    if (item.condition) message += `✨ *KONDISI:* ${item.condition}\n`;
    message += `📍 *LOKASI:* ${item.location}\n`;
    if (item.isScam) message += `⚠️ *SCAM WARNING:* Score ${item.scamScore}/100\n`;
    message += `───────────────────\n`;
    message += `🔗 [Klik Lihat di FB](${item.link})`;

    // 1. Send to Telegram
    if (this.tgBot && this.config.telegramChatId) {
      try {
        if (item.imageUrl) {
          await this.tgBot.sendPhoto(this.config.telegramChatId, item.imageUrl, {
            caption: message,
            parse_mode: 'Markdown'
          });
        } else {
          await this.tgBot.sendMessage(this.config.telegramChatId, message, { 
            parse_mode: 'Markdown' 
          });
        }
      } catch (err: any) {
        logger.error(`Telegram failed: ${err.message}`);
      }
    }

    // 2. Send to Discord Webhook
    if (this.config.discordWebhook) {
      try {
        await axios.post(this.config.discordWebhook, {
          content: message.replace(/\*/g, '**').replace(/_/g, ''), // Convert MD to Discord
          embeds: item.imageUrl ? [{ image: { url: item.imageUrl } }] : []
        });
      } catch (err: any) {
        logger.error(`Discord failed: ${err.message}`);
      }
    }

    // 3. Send to WhatsApp (Generic API implementation)
    if (this.config.whatsappToken && this.config.whatsappNumber) {
      try {
        // Implementation for WhatsApp provider (e.g., Fonnte, Waba, etc.)
        // logger.info('Sending WhatsApp alert...');
      } catch (err: any) {
        logger.error(`WhatsApp failed: ${err.message}`);
      }
    }
  }

  async sendDailyReport(stats: any) {
    const msg = `📊 *DAILY REPORT HUNTER*\n` +
                `───────────────────\n` +
                `🔎 Scanned: ${stats.totalScanned}\n` +
                `🎯 Hits: ${stats.totalHits}\n` +
                `💸 Potensi Cuan: Rp ${stats.potentialProfit.toLocaleString('id-ID')}\n` +
                `───────────────────`;
    
    if (this.tgBot && this.config.telegramChatId) {
      await this.tgBot.sendMessage(this.config.telegramChatId, msg, { parse_mode: 'Markdown' });
    }
  }
}
