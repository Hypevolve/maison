-- Comprehensive Supabase Sync Script
-- Usage: Run this in the Supabase SQL Editor.
-- This script is designed to be safe to run multiple times (idempotent).

-- 1. Enable Extensions
create extension if not exists "uuid-ossp";

-- 2. Create Tables (if they don't exist)

-- Profiles Table
create table if not exists public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  role text default 'customer' check (role in ('admin', 'customer')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Content Table
create table if not exists public.content (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  body text,
  image_url text,
  author_id uuid references public.profiles(id),
  is_published boolean default false,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Row Level Security (RLS)

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.content enable row level security;

-- Drop existing policies to avoid conflicts when re-running
drop policy if exists "Allow public read access to published content" on public.content;
drop policy if exists "Admins full access to content" on public.content;
drop policy if exists "Admins can read all profiles" on public.profiles;
drop policy if exists "Users can read own profile" on public.profiles;

-- Re-create Policies

-- Content Policies
create policy "Allow public read access to published content" 
on public.content for select using (is_published = true);

create policy "Admins full access to content" 
on public.content for all using (
  auth.uid() in (select id from public.profiles where role = 'admin')
);

-- Profiles Policies
create policy "Admins can read all profiles" 
on public.profiles for select using (
  auth.uid() in (select id from public.profiles where role = 'admin')
);

create policy "Users can read own profile" 
on public.profiles for select using (auth.uid() = id);


-- 4. Triggers & Functions (for new user handling)

create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'customer')
  on conflict (id) do nothing; -- Prevent error if profile exists
  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if exists to avoid duplication error (Postgres doesn't support generic DROP TRIGGER IF EXISTS well across versions without table, so we use specific syntax)
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 5. Seed Data & Admin Setup

-- Helper block to promote admin and insert posts
DO $$
DECLARE
    v_admin_email text := 'admin@maison.com'; -- CHANGE EMAIL HERE IF NEEDED
    v_admin_id uuid;
BEGIN
    -- A. Promote User to Admin
    -- We assume the user exists in auth.users. If not, this part does nothing.
    
    SELECT id INTO v_admin_id FROM auth.users WHERE email = v_admin_email;
    
    IF v_admin_id IS NOT NULL THEN
        -- Check if profile exists, if not create it (in case trigger missed it or manual insert needed)
        INSERT INTO public.profiles (id, email, role)
        VALUES (v_admin_id, v_admin_email, 'admin')
        ON CONFLICT (id) DO UPDATE SET role = 'admin';
        
        RAISE NOTICE 'User % promoted to admin.', v_admin_email;
    ELSE
        RAISE NOTICE 'Admin user % not found in auth.users. Please sign up first.', v_admin_email;
    END IF;

    -- B. Insert Blog Posts
    -- Only proceed if we have an admin ID to assign authorship to. 
    -- If no admin_id found, we can insert with NULL author if the schema allows, or skip.
    -- The schema allows nullable author_id.
    
    -- Post 1
    IF NOT EXISTS (SELECT 1 FROM public.content WHERE slug = 'moc-24-karatnog-zlata') THEN
        INSERT INTO public.content (title, slug, image_url, body, is_published, published_at, author_id)
        VALUES (
            'Moć 24-Karatnog Zlata u Njezi Kože',
            'moc-24-karatnog-zlata',
            'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2680&auto=format&fit=crop',
            '<h2>Zlato: Više od Plemenitog Metala</h2><p>Od vremena Kleopatre, koja je navodno spavala sa zlatnom maskom kako bi očuvala svoju ljepotu, do drevne kineske medicine gdje se zlato smatralo ključem mladosti, ovaj plemeniti metal oduvijek je fascinirao svijet kozmetike. Danas, nauka potvrđuje ono što su drevne civilizacije intuitivno znale: zlato je, zapravo, izvanredan saveznik vašem tenu.</p><h3>Šta je Koloidno Zlato?</h3><p>U laboratorijama <strong>Maison de MS</strong>, ne koristimo bilo kakvo zlato. Koristimo <em>koloidno zlato</em> – suspenziju ultra-finih čestica zlata u tečnosti. Zbog svoje mikroskopske veličine, ove čestice prodiru duboko u dermis, djelujući kao "vodiči" za druge aktivne sastojke.</p><blockquote>"Zlato nije samo estetski dodatak. Ono je katalizator koji budi uspavane stanice kože." – <em>Marina Ševkušić, Osnivač</em></blockquote><h3>Prednosti za Vašu Kožu</h3><ul><li><strong>Poboljšana Cirkulacija:</strong> Zlato stimuliše protok krvi, donoseći više kisika stanicama i dajući koži onaj prepoznatljivi "Maison sjaj".</li><li><strong>Usporavanje Gubitka Kolagena:</strong> Ioni zlata pomažu u usporavanju razgradnje kolagena i elastina, proteina odgovornih za čvrstoću kože.</li><li><strong>Protuupalno Djelovanje:</strong> Idealno za osjetljivu kožu, zlato smanjuje crvenilo i upale, stvarajući ujednačen ten.</li></ul><p>Otkrijte našu <em>L’Or Impérial</em> kolekciju i dozvolite svojoj koži da iskusi dodir čistog luksuza.</p>',
            true,
            NOW(),
            v_admin_id -- Can be NULL
        );
    END IF;

    -- Post 2
    IF NOT EXISTS (SELECT 1 FROM public.content WHERE slug = 'tajna-crne-orhideje') THEN
        INSERT INTO public.content (title, slug, image_url, body, is_published, published_at, author_id)
        VALUES (
            'Tajna Crne Orhideje: Cvijet Koji Ne Stari',
            'tajna-crne-orhideje',
            'https://images.unsplash.com/photo-1560731737-187515b17208?q=80&w=2450&auto=format&fit=crop',
            '<h2>Cvijet Otpornosti</h2><p>Visoko u peruanskim Andama, gdje su uvjeti surovi a zrak rijedak, cvjeta <strong>Crna Orhideja</strong> (<em>Cycnoches Cooperi</em>). Ovaj nevjerojatni cvijet razvio je jedinstvenu sposobnost prilagodbe i preživljavanja. Njegove latice sadrže visoku koncentraciju flavonoida, moćnih antioksidansa koji ga štite od UV zračenja i oksidativnog stresa.</p><h3>Adaptogeni u Njezi Kože</h3><p>Maison de MS je uspješno ekstrahirao esenciju ove otpornosti. Ekstrakt crne orhideje djeluje kao <em>adaptogen</em> za vašu kožu. Što to znači?</p><ul><li>Ako je vaša koža suha, pomaže joj zadržati vlagu.</li><li>Ako je pod stresom (zagađenje, sunce), jača njenu prirodnu barijeru.</li><li>Ako je umorna, potiče regeneraciju stanica.</li></ul><blockquote>"Priroda je naš najveći laboratorij. Crna orhideja nas uči da ljepota nije samo u izgledu, već u otpornosti."</blockquote><h3>Ritual Večernje Obnove</h3><p>Preporučujemo korištenje našeg seruma s crnom orhidejom u večernjim satima. Dok vi spavate, aktivni sastojci rade na popravljanju oštećenja nastalih tokom dana, osiguravajući da se probudite s kožom mekom poput baršuna.</p>',
            true,
            NOW() - INTERVAL '2 days',
            v_admin_id
        );
    END IF;

    -- Post 3
    IF NOT EXISTS (SELECT 1 FROM public.content WHERE slug = 'minimalisticka-rutina-sjaj') THEN
        INSERT INTO public.content (title, slug, image_url, body, is_published, published_at, author_id)
        VALUES (
            'Minimalistička Rutina za Maksimalan Sjaj',
            'minimalisticka-rutina-sjaj',
            'https://images.unsplash.com/photo-1556228578-8d8109315d90?q=80&w=2544&auto=format&fit=crop',
            '<h2>Manje je Više</h2><p>U svijetu preplavljenom proizvodima i koracima od 10 faza, <strong>Maison de MS</strong> zagovara povratak esencijalnom. Vjerujemo u "Skinimalizam" – filozofiju gdje je kvaliteta proizvoda važnija od kvantiteta.</p><h3>Tri Ključna Koraka</h3><p>Ne treba vam ormarić pun bočica da biste imali savršenu kožu. Dovoljna su tri prava saveznika:</p><ol><li><strong>Očišćenje bez Isušivanja:</strong> Počnite s našim uljnim čistačem koji otapa nečistoće bez narušavanja hidrolipidne barijere. Čista koža je platno za sve ostalo.</li><li><strong>Ciljana Hidratacija:</strong> Nanesite <em>Le Sérum Couronne</em>. Njegova lagana tekstura prodire duboko, donoseći nutrijente tamo gdje su najpotrebniji, a ne samo na površinu.</li><li><strong>Zaštita i Zaključavanje:</strong> Završite s <em>L’Or Impérial</em> kremom. Ona ne samo da hrani, već stvara nevidljivi štit protiv vanjskih agresura.</li></ol><h3>Dosljednost je Ključ</h3><p>Najskuplji tretman na svijetu neće djelovati ako se koristi jednom mjesečno. Tajna blistavosti leži u svakodnevnim, malim ritualima brige o sebi. Odvojite tih 5 minuta ujutro i navečer. Ne samo za svoju kožu, već za svoj um.</p>',
            true,
            NOW() - INTERVAL '5 days',
            v_admin_id
        );
    END IF;

END $$;
