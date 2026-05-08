import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const target = await prisma.searchTarget.create({
      data: {
        model: body.model,
        targetPrice: parseInt(body.targetPrice || body.buyPrice),
        maxPrice: parseInt(body.maxPrice || body.sellPrice),
        keywords: body.keywords || body.storage || "Any",
        isActive: true
      },
    });
    return NextResponse.json(target);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create target" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
    
    await prisma.searchTarget.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete target" }, { status: 500 });
  }
}
