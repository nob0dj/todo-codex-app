import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { Task, TaskCategory } from "@/lib/types";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const memoryStore: Task[] = [];

function getSupabase() {
  if (!supabaseUrl || !supabaseKey) return null;
  return createClient(supabaseUrl, supabaseKey);
}

export async function createTask(params: { title: string; original_prompt: string; category: TaskCategory }): Promise<Task> {
  const supabase = getSupabase();
  if (!supabase) {
    const task: Task = {
      id: randomUUID(),
      title: params.title,
      original_prompt: params.original_prompt,
      category: params.category,
      status: "pending",
      created_at: new Date().toISOString()
    };
    memoryStore.unshift(task);
    return task;
  }

  const { data, error } = await supabase
    .from("tasks")
    .insert({ ...params, status: "pending" })
    .select("*")
    .single();

  if (error) throw error;
  return data as Task;
}

export async function listTasks(): Promise<Task[]> {
  const supabase = getSupabase();
  if (!supabase) return [...memoryStore].sort((a, b) => b.created_at.localeCompare(a.created_at));

  const { data, error } = await supabase.from("tasks").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as Task[];
}

export async function markTaskDone(id: string): Promise<Task | null> {
  const supabase = getSupabase();
  if (!supabase) {
    const match = memoryStore.find((task) => task.id === id);
    if (!match) return null;
    match.status = "done";
    return match;
  }

  const { data, error } = await supabase.from("tasks").update({ status: "done" }).eq("id", id).select("*").single();
  if (error) return null;
  return data as Task;
}
