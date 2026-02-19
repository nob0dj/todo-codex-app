"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Task } from "@/lib/types";

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadTasks() {
    const res = await fetch("/api/tasks", { cache: "no-store" });
    const data = (await res.json()) as { tasks: Task[] };
    setTasks(data.tasks ?? []);
  }

  useEffect(() => {
    void loadTasks();
  }, []);

  const pending = useMemo(() => tasks.filter((task) => task.status !== "done"), [tasks]);
  const done = useMemo(() => tasks.filter((task) => task.status === "done"), [tasks]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    setPrompt("");
    await loadTasks();
    setLoading(false);
  }

  async function markDone(id: string) {
    await fetch(`/api/tasks/${id}/done`, { method: "PATCH" });
    await loadTasks();
  }

  return (
    <main className="container">
      <h1>Agent Queue</h1>
      <p>텍스트를 붙여넣으면 제목/카테고리를 자동 생성해 큐에 저장합니다.</p>

      <form onSubmit={handleSubmit} className="card">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="예: 내일 배포 전에 로그인 API 버그 원인 파악하고 hotfix 준비"
          rows={5}
        />
        <button type="submit" disabled={loading}>{loading ? "추가 중..." : "큐에 추가"}</button>
      </form>

      <section className="grid">
        <div>
          <h2>Pending</h2>
          {pending.map((task) => (
            <article key={task.id} className="task">
              <strong>{task.title}</strong>
              <span>{task.category}</span>
              <button onClick={() => markDone(task.id)}>Done</button>
            </article>
          ))}
          {!pending.length && <p className="empty">No pending tasks.</p>}
        </div>

        <div>
          <h2>Done</h2>
          {done.map((task) => (
            <article key={task.id} className="task done">
              <strong>{task.title}</strong>
              <span>{task.category}</span>
            </article>
          ))}
          {!done.length && <p className="empty">No done tasks yet.</p>}
        </div>
      </section>
    </main>
  );
}
