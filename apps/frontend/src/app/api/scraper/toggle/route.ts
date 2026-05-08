import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { active } = await request.json();
    
    const config = await prisma.settings.upsert({
      where: { id: "system-settings" },
      update: { isScraperActive: active },
      create: { 
        id: "system-settings",
        isScraperActive: active,
        scanIntervalMins: 5,
        antiScamKeywords: "minus,bypass,locked,iCloud"
      }
    });

    // Clear logs if stopped
    if (!active) {
      await prisma.log.deleteMany();
    }

    return NextResponse.json(config);
  } catch (error) {
    console.error("Error toggling scraper:", error);
    return NextResponse.json({ error: "Failed to toggle scraper" }, { status: 500 });
  }
}
