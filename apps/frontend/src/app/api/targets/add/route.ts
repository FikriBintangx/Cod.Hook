import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { model, storage, buyPrice, sellPrice } = await req.json();
    
    const target = await prisma.searchTarget.create({
      data: {
        model,
        targetPrice: parseInt(buyPrice),
        maxPrice: parseInt(sellPrice),
        keywords: storage,
        isActive: true
      }
    });

    return NextResponse.json({ success: true, target });
  } catch (error) {
    console.error("Failed to add target:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
