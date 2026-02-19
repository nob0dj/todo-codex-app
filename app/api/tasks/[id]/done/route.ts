import { NextRequest, NextResponse } from "next/server";
import { markTaskDone } from "@/lib/db";

export async function PATCH(_request: NextRequest, { params }: { params: { id: string } }) {
  const task = await markTaskDone(params.id);
  if (!task) return NextResponse.json({ error: "Task not found" }, { status: 404 });
  return NextResponse.json({ task });
}
