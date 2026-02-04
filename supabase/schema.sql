-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles Table (for Role-Based Access Control)
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  role text default 'customer' check (role in ('admin', 'customer')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Content Table (Blog Posts)
create table public.content (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  body text, -- Stores HTML content from TipTap
  image_url text,
  author_id uuid references public.profiles(id),
  is_published boolean default false,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;
alter table public.content enable row level security;

-- Public Access
create policy "Allow public read access to published content" 
on public.content for select using (is_published = true);

-- Admin Access
create policy "Admins full access to content" 
on public.content for all using (
  auth.uid() in (select id from public.profiles where role = 'admin')
);

create policy "Admins can read all profiles" 
on public.profiles for select using (
  auth.uid() in (select id from public.profiles where role = 'admin')
);

create policy "Users can read own profile" 
on public.profiles for select using (auth.uid() = id);

-- Trigger to create profile on signup
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'customer');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
