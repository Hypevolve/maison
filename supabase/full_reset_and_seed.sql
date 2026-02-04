-- FULL RESET AND SEED SCRIPT
-- WARNING: This will delete all existing data in 'content' and 'profiles' tables.

-- ==========================================
-- 1. CLEANUP
-- ==========================================
DROP TABLE IF EXISTS content;
DROP TABLE IF EXISTS profiles;

-- ==========================================
-- 2. SCHEMA SETUP
-- ==========================================

-- Create Profiles Table
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    role TEXT DEFAULT 'user',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Content Table (with SEO fields)
CREATE TABLE content (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    body TEXT,
    image_url TEXT,
    author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT false,
    published_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    -- SEO Fields
    meta_title TEXT,
    meta_description TEXT,
    keywords TEXT
);

-- ==========================================
-- 3. RLS POLICIES (SECURITY)
-- ==========================================

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Public profiles read access" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Content Policies
CREATE POLICY "Public content read access" ON content FOR SELECT USING (true);
CREATE POLICY "Admins can insert content" ON content FOR INSERT 
WITH CHECK ( auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin') );
CREATE POLICY "Admins can update content" ON content FOR UPDATE
USING ( auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin') );
CREATE POLICY "Admins can delete content" ON content FOR DELETE
USING ( auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin') );

-- ==========================================
-- 4. SEED ADMIN USER
-- ==========================================

-- We use the User ID from your logs: ffe41ce4-4217-4d87-83ab-b7bb61f44841
-- If this ID changes (new signup), you must update this or run the 'promote_admin.sql' script later.
INSERT INTO profiles (id, email, role)
VALUES 
    ('ffe41ce4-4217-4d87-83ab-b7bb61f44841', 'admin@maison.com', 'admin')
ON CONFLICT (id) DO UPDATE 
SET role = 'admin', email = 'admin@maison.com';

-- ==========================================
-- 5. SEED CONTENT (BOSNIAN SEO POSTS)
-- ==========================================

INSERT INTO content (title, slug, body, image_url, is_published, published_at, author_id, meta_title, meta_description, keywords)
VALUES
(
    'Zlatna pravila njege kože: Vodič za blistav ten', 
    'zlatna-pravila-njege-koze', 
    '<p>Svaka žena teži besprijekornom tenu, ali put do njega nije uvijek jednostavan. <strong>Maison de MS</strong> vam otkriva tajne pravilne njege.</p><h2>1. Hidratacija je ključ</h2><p>Bez obzira na tip kože, hidratacija je osnova. Koristite serume bogate hijaluronskom kiselinom.</p><h2>2. Zaštita od sunca</h2><p>Nikada ne preskačite SPF, čak ni zimi. UV zračenje je glavni uzrok prijevremenog starenja.</p><blockquote>Lijepa koža zahtijeva posvećenost, a ne čudo.</blockquote>', 
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80', 
    true, 
    NOW(), 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Zlatna pravila njege kože | Maison de MS',
    'Otkrijte osnovna pravila za postizanje blistavog i zdravog tena uz Maison de MS stručne savjete o hidrataciji i zaštiti.',
    'njega kože, hidratacija, SPF, blistav ten, skincare rutina'
),
(
    'Anti-Ageing revolucija: Kako zaustaviti vrijeme', 
    'anti-ageing-revolucija', 
    '<p>Starenje je prirodan proces, ali to ne znači da ne možemo izgledati najbolje u svakoj dobi. Naša <strong>Gold Collection</strong> dizajnirana je upravo s tim ciljem.</p><h2>Sastojci koji čine razliku</h2><ul><li><strong>Retinol:</strong> Potiče obnovu stanica.</li><li><strong>Vitamin C:</strong> Vraća sjaj i briše mrlje.</li><li><strong>Peptidi:</strong> Učvršćuju kožu.</li></ul><p>Investirajte u svoju kožu danas, ona će vam biti zahvalna sutra.</p>', 
    'https://images.unsplash.com/photo-1556228578-8d8948718994?auto=format&fit=crop&q=80', 
    true, 
    NOW() - INTERVAL '1 day', 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Anti-Ageing Tajne i Savjeti | Maison de MS',
    'Saznajte kako usporiti starenje kože uz pomoć retinola, vitamina C i naše ekskluzivne Gold kolekcije.',
    'anti-ageing, bore, retinol, vitamin c, pomlađivanje'
),
(
    'Moć prirode: Zašto birati organsku kozmetiku?', 
    'moc-prirode-organska-kozmetika', 
    '<p>Sintetički sastojci često izazivaju iritacije. <strong>Prirodna kozmetika</strong> nudi nježniju, ali jednako efikasnu alternativu.</p><p>Biljna ulja, ekstrakti cvijeća i minerali pružaju koži ono što joj je zaista potrebno, bez štetnih parabena i sulfata. Maison de MS koristi samo certificirane organske sastojke visoke potencije.</p>', 
    'https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?auto=format&fit=crop&q=80', 
    true, 
    NOW() - INTERVAL '3 days', 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Prednosti Organske Kozmetike | Maison de MS',
    'Zašto je prirodna kozmetika bolji izbor za vašu kožu? Istražujemo benefite organskih sastojaka bez štetnih kemikalija.',
    'prirodna kozmetika, organsko, bez parabena, zdrava koža'
),
(
    'Noćna rutina: Tajna jutarnjeg sjaja', 
    'nocna-rutina-tajna-sjaja', 
    '<p>Dok spavate, vaša koža se obnavlja. Zato je <strong>noćna njega</strong> presudna.</p><h2>Koraci savršene večernje rutine:</h2><ol><li>Dvostruko čišćenje lica.</li><li>Toniranje za balans pH vrijednosti.</li><li>Bogata noćna krema ili ulje.</li></ol><p>Probajte naš <em>Maison Midnight Serum</em> i probudite se preporođeni.</p>', 
    'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80', 
    true, 
    NOW() - INTERVAL '5 days', 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Savršena Noćna Rutina za Lice | Maison de MS',
    'Vaša koža se obnavlja noću. Naučite kako maksimizirati taj proces uz pravilnu noćnu rutinu njege lica.',
    'noćna rutina, njega lica, serum, čišćenje lica'
);
