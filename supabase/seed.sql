-- INSTRUCTIONS:
-- 1. Create a user in your app or Supabase Authentication with the email 'admin@maison.com' (or change the email below to yours).
-- 2. Run this entire script in the Supabase SQL Editor.

-- 1. Promote User to Admin
-- This assumes the user already signed up and exists in auth.users and public.profiles
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
    SELECT id FROM auth.users WHERE email = 'admin@maison.com'
);

-- 2. Insert Blog Posts (Content)
-- We will use the admin user's ID for authorship. 
-- If the user doesn't exist, these posts won't have an author (or query will fail if author_id is strict, but schema allows null usually or we can subquery).
-- Our schema had author_id references profiles(id).

WITH admin_user AS (
    SELECT id FROM auth.users WHERE email = 'admin@maison.com' LIMIT 1
)
INSERT INTO public.content (title, slug, image_url, body, is_published, published_at, author_id)
VALUES 
(
    'Moć 24-Karatnog Zlata u Njezi Kože',
    'moc-24-karatnog-zlata',
    'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2680&auto=format&fit=crop',
    '<h2>Zlato: Više od Plemenitog Metala</h2><p>Od vremena Kleopatre, koja je navodno spavala sa zlatnom maskom kako bi očuvala svoju ljepotu, do drevne kineske medicine gdje se zlato smatralo ključem mladosti, ovaj plemeniti metal oduvijek je fascinirao svijet kozmetike. Danas, nauka potvrđuje ono što su drevne civilizacije intuitivno znale: zlato je, zapravo, izvanredan saveznik vašem tenu.</p><h3>Šta je Koloidno Zlato?</h3><p>U laboratorijama <strong>Maison de MS</strong>, ne koristimo bilo kakvo zlato. Koristimo <em>koloidno zlato</em> – suspenziju ultra-finih čestica zlata u tečnosti. Zbog svoje mikroskopske veličine, ove čestice prodiru duboko u dermis, djelujući kao "vodiči" za druge aktivne sastojke.</p><blockquote>"Zlato nije samo estetski dodatak. Ono je katalizator koji budi uspavane stanice kože." – <em>Marina Ševkušić, Osnivač</em></blockquote><h3>Prednosti za Vašu Kožu</h3><ul><li><strong>Poboljšana Cirkulacija:</strong> Zlato stimuliše protok krvi, donoseći više kisika stanicama i dajući koži onaj prepoznatljivi "Maison sjaj".</li><li><strong>Usporavanje Gubitka Kolagena:</strong> Ioni zlata pomažu u usporavanju razgradnje kolagena i elastina, proteina odgovornih za čvrstoću kože.</li><li><strong>Protuupalno Djelovanje:</strong> Idealno za osjetljivu kožu, zlato smanjuje crvenilo i upale, stvarajući ujednačen ten.</li></ul><p>Otkrijte našu <em>L’Or Impérial</em> kolekciju i dozvolite svojoj koži da iskusi dodir čistog luksuza.</p>',
    true,
    NOW(),
    (SELECT id FROM admin_user)
),
(
    'Tajna Crne Orhideje: Cvijet Koji Ne Stari',
    'tajna-crne-orhideje',
    'https://images.unsplash.com/photo-1560731737-187515b17208?q=80&w=2450&auto=format&fit=crop',
    '<h2>Cvijet Otpornosti</h2><p>Visoko u peruanskim Andama, gdje su uvjeti surovi a zrak rijedak, cvjeta <strong>Crna Orhideja</strong> (<em>Cycnoches Cooperi</em>). Ovaj nevjerojatni cvijet razvio je jedinstvenu sposobnost prilagodbe i preživljavanja. Njegove latice sadrže visoku koncentraciju flavonoida, moćnih antioksidansa koji ga štite od UV zračenja i oksidativnog stresa.</p><h3>Adaptogeni u Njezi Kože</h3><p>Maison de MS je uspješno ekstrahirao esenciju ove otpornosti. Ekstrakt crne orhideje djeluje kao <em>adaptogen</em> za vašu kožu. Što to znači?</p><ul><li>Ako je vaša koža suha, pomaže joj zadržati vlagu.</li><li>Ako je pod stresom (zagađenje, sunce), jača njenu prirodnu barijeru.</li><li>Ako je umorna, potiče regeneraciju stanica.</li></ul><blockquote>"Priroda je naš najveći laboratorij. Crna orhideja nas uči da ljepota nije samo u izgledu, već u otpornosti."</blockquote><h3>Ritual Večernje Obnove</h3><p>Preporučujemo korištenje našeg seruma s crnom orhidejom u večernjim satima. Dok vi spavate, aktivni sastojci rade na popravljanju oštećenja nastalih tokom dana, osiguravajući da se probudite s kožom mekom poput baršuna.</p>',
    true,
    NOW() - INTERVAL '2 days',
    (SELECT id FROM admin_user)
),
(
    'Minimalistička Rutina za Maksimalan Sjaj',
    'minimalisticka-rutina-sjaj',
    'https://images.unsplash.com/photo-1556228578-8d8109315d90?q=80&w=2544&auto=format&fit=crop',
    '<h2>Manje je Više</h2><p>U svijetu preplavljenom proizvodima i koracima od 10 faza, <strong>Maison de MS</strong> zagovara povratak esencijalnom. Vjerujemo u "Skinimalizam" – filozofiju gdje je kvaliteta proizvoda važnija od kvantiteta.</p><h3>Tri Ključna Koraka</h3><p>Ne treba vam ormarić pun bočica da biste imali savršenu kožu. Dovoljna su tri prava saveznika:</p><ol><li><strong>Očišćenje bez Isušivanja:</strong> Počnite s našim uljnim čistačem koji otapa nečistoće bez narušavanja hidrolipidne barijere. Čista koža je platno za sve ostalo.</li><li><strong>Ciljana Hidratacija:</strong> Nanesite <em>Le Sérum Couronne</em>. Njegova lagana tekstura prodire duboko, donoseći nutrijente tamo gdje su najpotrebniji, a ne samo na površinu.</li><li><strong>Zaštita i Zaključavanje:</strong> Završite s <em>L’Or Impérial</em> kremom. Ona ne samo da hrani, već stvara nevidljivi štit protiv vanjskih agresura.</li></ol><h3>Dosljednost je Ključ</h3><p>Najskuplji tretman na svijetu neće djelovati ako se koristi jednom mjesečno. Tajna blistavosti leži u svakodnevnim, malim ritualima brige o sebi. Odvojite tih 5 minuta ujutro i navečer. Ne samo za svoju kožu, već za svoj um.</p>',
    true,
    NOW() - INTERVAL '5 days',
    (SELECT id FROM admin_user)
);
