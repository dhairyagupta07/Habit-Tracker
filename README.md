# Habit Tracker with Insights

A production-style React web application that helps users build consistent routines and get data-driven feedback on their habits.

## Problem Statement

Students and working professionals often start habits but fail to stay consistent because they do not get measurable feedback. This app solves that by combining habit planning, daily completion logging, and weekly insights in one dashboard.

### Who is the user?
- Learners and professionals who want better discipline
- People building long-term routines (health, learning, productivity)

### Why does this matter?
- Better consistency improves outcomes in academics and career
- Insight-driven tracking creates accountability and motivation

## Core Features

- Supabase Authentication (signup/login/logout)
- Protected routes for authenticated users
- Habit CRUD (create, read, update daily completion, delete)
- Weekly insights dashboard:
  - Total habits
  - Completed today
  - Weekly completions
  - Top performing habit
- Responsive UI for mobile and desktop
- Error and loading states for better UX

## React Concepts Demonstrated

- Functional components
- Props and component composition
- `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`
- Controlled components
- Conditional rendering
- Lists and keys
- Lifting state up through context and component boundaries
- Routing with `react-router-dom`
- Global state with Context API
- Lazy loading with `React.lazy` + `Suspense`

## Tech Stack

- React 19
- Vite
- React Router
- Supabase Auth
- Supabase Postgres
- ESLint

## Project Structure

```
src/
  components/
  pages/
  hooks/
  context/
  services/
```

## Setup Instructions

1. Install dependencies:
   - `npm install`
2. Create a `.env` file based on `.env.example`
3. Add your Supabase project credentials
4. Run development server:
   - `npm run dev`

## Supabase Setup

1. Create a Supabase project
2. Enable email auth in `Authentication > Providers`
3. Add `.env` values:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Create a `habits` table:

```sql
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null,
  category text not null,
  target_per_week int not null default 1,
  completion_dates text[] not null default '{}',
  created_at timestamptz not null default now()
);
```

5. Enable Row Level Security and add policies:

```sql
alter table public.habits enable row level security;

create policy "Users can view own habits"
on public.habits for select
using (auth.uid() = user_id);

create policy "Users can insert own habits"
on public.habits for insert
with check (auth.uid() = user_id);

create policy "Users can update own habits"
on public.habits for update
using (auth.uid() = user_id);

create policy "Users can delete own habits"
on public.habits for delete
using (auth.uid() = user_id);
```

## Scripts

- `npm run dev` - Start development server
- `npm run lint` - Run linter
- `npm run build` - Create production build
- `npm run preview` - Preview production build
