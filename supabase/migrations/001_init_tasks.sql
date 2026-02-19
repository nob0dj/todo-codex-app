create type task_status as enum ('pending','processing','done','failed');
create type task_category as enum ('Writing','Research','Coding','Planning','Admin');

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  original_prompt text not null,
  category task_category not null,
  status task_status default 'pending',
  created_at timestamptz default now()
);
