import OpenAI from "openai";
import { CATEGORIES, TaskCategory } from "@/lib/types";

const SYSTEM_PROMPT = `너는 작업 정리 도구의 구조화 엔진이다.
입력된 텍스트로부터 JSON 형태로 다음만 출력하라.

{
"title": "…",
"category": "Writing | Research | Coding | Planning | Admin"
}

title은 실행 가능한 작업 제목.
category는 위 5개 중 하나.
JSON 외 다른 출력 금지.`;

function heuristicCategory(input: string): TaskCategory {
  const lower = input.toLowerCase();
  if (/(bug|code|refactor|api|deploy|ts|javascript|python)/.test(lower)) return "Coding";
  if (/(draft|write|blog|doc|copy|email)/.test(lower)) return "Writing";
  if (/(investigate|research|find|benchmark|compare)/.test(lower)) return "Research";
  if (/(plan|roadmap|milestone|schedule|strategy)/.test(lower)) return "Planning";
  return "Admin";
}

function heuristicTitle(input: string): string {
  const compact = input.replace(/\s+/g, " ").trim();
  if (!compact) return "Inbox task";
  const clipped = compact.slice(0, 70);
  return clipped.charAt(0).toUpperCase() + clipped.slice(1);
}

export async function generateTaskMetadata(input: string): Promise<{ title: string; category: TaskCategory }> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return { title: heuristicTitle(input), category: heuristicCategory(input) };
  }

  const client = new OpenAI({ apiKey });
  try {
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: input }
      ]
    });

    const content = response.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(content) as { title?: string; category?: string };
    const category = CATEGORIES.includes(parsed.category as TaskCategory)
      ? (parsed.category as TaskCategory)
      : heuristicCategory(input);

    return {
      title: parsed.title?.trim() || heuristicTitle(input),
      category
    };
  } catch {
    return { title: heuristicTitle(input), category: heuristicCategory(input) };
  }
}
