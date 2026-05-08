import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { id, isActive } = await req.json();
    
    const target = await prisma.searchTarget.update({
      where: { id },
      data: { isActive }
    });

    return NextResponse.json({ success: true, target });
  } catch (error) {
    console.error("Failed to toggle target:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
