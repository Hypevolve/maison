-- ============================================================
-- MAISON DE MS - COMPLETE SUPABASE SETUP
-- ============================================================
-- Instructions:
-- 1. Run this ENTIRE script in Supabase Dashboard > SQL Editor.
-- 2. After running, go to Authentication > Users > "Add user" (top right).
--    - Enter email: admin@maison.com
--    - Enter password: password123
--    - Click "Create user".
-- 3. Come back to SQL Editor and run the ADMIN PROMOTION script below.
-- ============================================================

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- ============================================================
-- SECTION 1: CREATE TABLES
-- ============================================================

-- Drop existing tables to start fresh (WARNING: This deletes data!)
drop table if exists public.content cascade;
drop table if exists public.profiles cascade;

-- Profiles Table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'customer' check (role in ('admin', 'customer')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Content (Blog Posts) Table
create table public.content (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  body text,
  image_url text,
  author_id uuid references public.profiles(id) on delete set null,
  is_published boolean default false,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================================
-- SECTION 2: ROW LEVEL SECURITY (RLS)
-- ============================================================

alter table public.profiles enable row level security;
alter table public.content enable row level security;

-- Profiles Policies
create policy "Users can read own profile"
on public.profiles for select using (auth.uid() = id);

create policy "Admins can read all profiles"
on public.profiles for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Content Policies
create policy "Public can read published content"
on public.content for select using (is_published = true);

create policy "Admins have full access to content"
on public.content for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- ============================================================
-- SECTION 3: TRIGGER FOR NEW USER PROFILE CREATION
-- ============================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'customer');
  return new;
end;
$$;

-- Remove old trigger if exists, then create new one
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- SECTION 4: SEED BLOG POSTS (Optional Sample Data)
-- ============================================================

insert into public.content (title, slug, image_url, body, is_published, published_at)
values
(
  'Moć 24-Karatnog Zlata u Njezi Kože',
  'moc-24-karatnog-zlata',
  'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2680',
  '<h2>Zlato: Više od Plemenitog Metala</h2><p>Od vremena Kleopatre, ovaj plemeniti metal oduvijek je fascinirao svijet kozmetike. Danas, nauka potvrđuje ono što su drevne civilizacije intuitivno znale.</p><h3>Prednosti za Vašu Kožu</h3><ul><li><strong>Poboljšana Cirkulacija</strong></li><li><strong>Usporavanje Gubitka Kolagena</strong></li><li><strong>Protuupalno Djelovanje</strong></li></ul>',
  true,
  now()
),
(
  'Tajna Crne Orhideje',
  'tajna-crne-orhideje',
  'https://images.unsplash.com/photo-1560731737-187515b17208?q=80&w=2450',
  '<h2>Cvijet Otpornosti</h2><p>Visoko u peruanskim Andama cvjeta Crna Orhideja. Ovaj cvijet razvio je jedinstvenu sposobnost prilagodbe.</p>',
  true,
  now() - interval '2 days'
),
(
  'Minimalistička Rutina za Maksimalan Sjaj',
  'minimalisticka-rutina-sjaj',
  'https://images.unsplash.com/photo-1556228578-8d8109315d90?q=80&w=2544',
  '<h2>Manje je Više</h2><p>Maison de MS zagovara povratak esencijalnom. Vjerujemo u Skinimalizam.</p>',
  true,
  now() - interval '5 days'
);

-- ============================================================
-- DONE! Now follow Step 2 in the instructions at the top.
-- ============================================================
