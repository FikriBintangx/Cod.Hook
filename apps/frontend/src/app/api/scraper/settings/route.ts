import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    const config = await prisma.settings.upsert({
      where: { id: "system-settings" },
      update: {
        telegramToken: data.telegramBotToken || data.telegramToken,
        telegramChatId: data.telegramChatId,
        scanIntervalMins: parseInt(data.scrapeInterval) || data.scanIntervalMins || 5,
        antiScamKeywords: data.scamKeywords || data.antiScamKeywords || "minus,bypass,locked,iCloud"
      },
      create: { 
        id: "system-settings",
        isScraperActive: true,
        telegramToken: data.telegramBotToken || data.telegramToken,
        telegramChatId: data.telegramChatId,
        scanIntervalMins: parseInt(data.scrapeInterval) || data.scanIntervalMins || 5,
        antiScamKeywords: data.scamKeywords || data.antiScamKeywords || "minus,bypass,locked,iCloud"
      }
    });

    return NextResponse.json(config);
  } catch (error: any) {
    console.error("Settings API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
