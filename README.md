# Guitar Assistant AI Setup

This app uses **React**, **Tailwind CSS**, **Supabase**, and **Google Gemini AI**.

## 1. Supabase Setup
Create the following tables in your Supabase SQL Editor:

```sql
-- 1. Courses Table
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  thumbnail_url text,
  price decimal default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Lessons Table
create table lessons (
  id uuid default gen_random_uuid() primary key,
  course_id uuid references courses(id) on delete cascade,
  title text not null,
  youtube_id text not null,
  "order" int not null,
  is_free boolean default false
);

-- 3. Purchases Table
create table purchases (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  course_id uuid references courses(id) on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, course_id)
);

-- Enable RLS (Optional but recommended)
alter table courses enable row level security;
alter table lessons enable row level security;
alter table purchases enable row level security;

-- Policies (Simple example: everyone can read courses/lessons, users can read their own purchases)
create policy "Allow public read on courses" on courses for select using (true);
create policy "Allow public read on lessons" on lessons for select using (true);
create policy "Allow users to view own purchases" on purchases for select using (auth.uid() = user_id);
create policy "Allow users to insert own purchases" on purchases for insert with check (auth.uid() = user_id);
```

## 2. Environment Variables
Add these to your **Secrets** panel in AI Studio:
- `GEMINI_API_KEY`: (Automatically injected, but ensure you have a project secret if needed)
- `VITE_SUPABASE_URL`: Your Supabase Project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase Project Anon Key

## 3. Features
- **AI Chat**: Responds in Burmese first if Burmese input is detected, then provides English.
- **Tuner**: Requires microphone permission. Detects pitch and shows cent offset.
- **Metronome**: Real-time tempo control using Tone.js.
- **Courses**: Simulated purchase logic stores data in Supabase `purchases` table.
