export const CATEGORIES = ["Writing", "Research", "Coding", "Planning", "Admin"] as const;
export type TaskCategory = (typeof CATEGORIES)[number];

export const STATUSES = ["pending", "processing", "done", "failed"] as const;
export type TaskStatus = (typeof STATUSES)[number];

export interface Task {
  id: string;
  title: string;
  original_prompt: string;
  category: TaskCategory;
  status: TaskStatus;
  created_at: string;
}
