import { NextRequest, NextResponse } from "next/server";
import { createTask, listTasks } from "@/lib/db";
import { generateTaskMetadata } from "@/lib/llm";

export async function GET() {
  try {
    const tasks = await listTasks();
    return NextResponse.json({ tasks });
  } catch {
    return NextResponse.json({ error: "Failed to list tasks" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { prompt?: string };
    if (!body.prompt?.trim()) {
      return NextResponse.json({ error: "prompt is required" }, { status: 400 });
    }

    const metadata = await generateTaskMetadata(body.prompt);
    const task = await createTask({
      title: metadata.title,
      original_prompt: body.prompt,
      category: metadata.category
    });

    return NextResponse.json({ task }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
  }
}
