-- UPDATE BLOG CONTENT SCRIPT
-- This script updates the 4 existing blog posts with expanded, high-quality SEO content.
-- It works by deleting the old entries (by slug) and re-inserting them with the new rich text.

-- 1. Remove old versions to prevent duplicates
DELETE FROM content WHERE slug IN (
    'zlatna-pravila-njege-koze',
    'anti-ageing-revolucija',
    'moc-prirode-organska-kozmetika',
    'nocna-rutina-tajna-sjaja'
);

-- 2. Insert Expanded Content
INSERT INTO content (title, slug, body, image_url, is_published, published_at, author_id, meta_title, meta_description, keywords)
VALUES
(
    'Zlatna pravila njege kože: Sveobuhvatni vodič za blistav ten', 
    'zlatna-pravila-njege-koze', 
    '<p>Svaka žena teži besprijekornom, zdravom tenu koji zrači svježinom. No, u moru kozmetičkih proizvoda i savjeta, lako se izgubiti. <strong>Maison de MS</strong> donosi vam esencijalni vodič kroz temelje pravilne njege koji će transformirati vašu kožu.</p>
    
    <h2>1. Hidratacija: Temelj zdrave barijere</h2>
    <p>Bez obzira imate li suhu, masnu ili mješovitu kožu, <strong>hidratacija je apsolutni imperativ</strong>. Dehidrirana koža gubi elastičnost, izgleda sivo i umorno, a bore postaju izraženije.</p>
    <ul>
        <li><strong>Hijaluronska kiselina:</strong> Magnet za vlagu koji može zadržati do 1000 puta svoju težinu u vodi. Nanesite je na vlažno lice za maksimalan učinak.</li>
        <li><strong>Ceramidi:</strong> Lipidi koji popunjavaju pukotine u kožnoj barijeri, sprječavajući gubitak vlage i štiteći od vanjskih agresora.</li>
        <li><strong>Glicerin:</strong> Klasičan, ali moćan ovlaživač koji kožu čini mekom i podatnom.</li>
    </ul>

    <h2>2. Zaštita od sunca (SPF) nije opcija, već nužnost</h2>
    <p>Mnogi vjeruju da je SPF potreban samo ljeti na plaži. To je <em>najveća zabluda</em> u svijetu njege kože. UVA zrake (koje uzrokuju starenje) prodiru kroz oblake i staklo tijekom cijele godine.</p>
    <blockquote>"Oko 90% vidljivih znakova starenja uzrokovano je UV zračenjem. Preskakanje SPF-a znači da svi ostali koraci njege gube smisao."</blockquote>
    <p>Birajte kreme širokog spektra sa najmanje faktorom 30 i nanosite ih svako jutro kao završni korak rutine.</p>

    <h2>3. Dosljednost prije intenziteta</h2>
    <p>Najskuplji serum na svijetu neće djelovati ako ga koristite jednom mjesečno. Tajna blistavog tena leži u malim, svakodnevnim ritualima. Jutarnje čišćenje, vitamin C serum i SPF, te večernje dvostruko čišćenje i retinol ili peptidi – to je formula uspjeha.</p>

    <h2>4. Slušajte svoju kožu</h2>
    <p>Koža nije statična; ona se mijenja s godisnjim dobima, hormonima i razinom stresa. Ako osjetite zatezanje, pojačajte hidrataciju. Ako se pojave nepravilnosti, uvedite salicilnu kiselinu. Prilagodite rutinu trenutnim potrebama umjesto da slijepo pratite trendove.</p>
    
    <p>Uz pravilnu njegu i malo strpljenja, vaša koža može postići onaj željeni <em>Maison</em> sjaj. Zapamtite, njega kože je maraton, a ne sprint.</p>', 
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80', 
    true, 
    NOW(), 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Vodič za Njegu Kože: Hidratacija i SPF | Maison de MS',
    'Otkrijte detaljan vodič za postizanje blistavog tena. Stručni savjeti o hidrataciji, važnosti SPF zaštite i sastojcima poput hijalurona i ceramida.',
    'njega kože, hidratacija lica, SPF zaštita, hijaluronska kiselina, ceramidi, skincare rutina, blistav ten'
),
(
    'Anti-Ageing Revolucija: Znanost iza vječne mladosti', 
    'anti-ageing-revolucija', 
    '<p>Starenje je prirodan i neizbježan proces, privilegija koju nemaju svi. Ipak, moderna dermatologija nam omogućuje da starimo <em>graciozno</em>, zadržavajući vitalnost i sjaj kože. Naša ekskluzivna <strong>Gold Collection</strong> inspirirana je upravo ovim principima.</p>

    <h2>Sveto trojstvo pomlađivanja</h2>
    <p>Ako želite vidljive rezultate, fokusirajte se na sastojke koji imaju klinički dokazano djelovanje. Ovo su stupovi svake ozbiljne anti-age rutine:</p>

    <h3>1. Retinoidi (Vitamin A)</h3>
    <p>Zlatni standard u dermatologiji. Retinol ubrzava izmjenu stanica (cell turnover), potiče proizvodnju kolagena i zaglađuje fine linije. </p>
    <ul>
        <li><strong>Savjet:</strong> Počnite polako. Koristite ga 2 puta tjedno navečer, postupno povećavajući učestalost kako bi se koža naviknula ("retinizacija").</li>
    </ul>

    <h3>2. Vitamin C</h3>
    <p>Snažan antioksidans koji štiti kožu od slobodnih radikala (zagađenje, UV zrake). Osim zaštite, on je ključan za sintezu kolagena i posvjetljivanje hiperpigmentacijskih mrlja.</p>

    <h3>3. Peptidi</h3>
    <p>Ovi kratki lanci aminokiselina djeluju kao "glasnici" koji šalju signale koži da se obnovi. Oni su nježniji od retinola, ali izuzetno učinkoviti u vraćanju čvrstoće i tonusa.</p>

    <h2>Prevencija je bolja od korekcije</h2>
    <p>Najbolje vrijeme za početak anti-age njege su kasne dvadesete. Tada proizvodnja kolagena počinje prirodno opadati (oko 1% godišnje). Uvođenjem antioksidansa i retinola na vrijeme, dramatično usporavate nastanak dubokih bora.</p>

    <blockquote>"Vaše lice u dvadesetima vam je dala priroda. Lice u pedesetima morate zaslužiti." – Coco Chanel</blockquote>
    
    <p>Uz Maison de MS Gold Collection, svojoj koži pružate luksuznu njegu utemeljenu na znanosti, za rezultate koji se vide i osjećaju.</p>', 
    'https://images.unsplash.com/photo-1556228578-8d8948718994?auto=format&fit=crop&q=80', 
    true, 
    NOW() - INTERVAL '2 days', 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Anti-Ageing Vodič: Retinol, Vitamin C i Peptidi | Maison de MS',
    'Saznajte sve o znanosti pomlađivanja. Kako retinol, vitamin C i peptidi mogu usporiti starenje i vratiti vašoj koži mladenački sjaj.',
    'anti-ageing, retinol, vitamin c, peptidi, bore, kolagen, pomlađivanje lica, njega zrele kože'
),
(
    'Moć prirode: Zašto odabrati organsku kozmetiku?', 
    'moc-prirode-organska-kozmetika', 
    '<p>U svijetu gdje smo svakodnevno bombardirani kemikalijama, povratak prirodi nije samo trend – to je pokret za zdravlje i održivost. <strong>Organska kozmetika</strong> više nije samo "blaga alternativa"; ona je postala moćna sila zahvaljujući naprednim metodama ekstrakcije.</p>

    <h2>Što zapravo znači "Organsko"?</h2>
    <p>Organska kozmetika jamči da su sastojci uzgojeni bez pesticida, herbicida i GMO-a. To nije važno samo za planet, već i za vašu kožu. Takvi sastojci su bogatiji nutrijentima jer biljka razvija vlastiti obrambeni mehanizam (antioksidanse) koji potom prenosimo u bočicu.</p>

    <h2>Sintetika vs. Priroda</h2>
    <ul>
        <li><strong>Bez štetnih aditiva:</strong> Konvencionalna kozmetika često sadrži parabene, silikone i naftne derivate koji mogu začepiti pore ili izazvati hormonalne smetnje.</li>
        <li><strong>Biokompatibilnost:</strong> Prirodna ulja (poput jojobe ili argana) imaju strukturu sličnu ljudskom sebumu, što znači da prodiru dublje i koža ih lakše prepoznaje i iskorištava.</li>
    </ul>

    <h2>Maison de MS pristup</h2>
    <p>Mi vjerujemo u simbiozu prirode i znanosti. Ne koristimo "punila" (fillers). Svaki sastojak u našoj bočici ima svoju svrhu:</p>
    <ul>
        <li><em>Ekstrakt ruže</em> za umirivanje i hidrataciju.</li>
        <li><em>Ulje divlje ruže</em> za regeneraciju ožiljaka.</li>
        <li><em>Ekstrakt zelenog čaja</em> za snažnu antioksidativnu zaštitu.</li>
    </ul>

    <p>Odabirom organske kozmetike, ne birate samo proizvod. Birate zdravlje, poštovanje prema prirodi i dugoročnu ljepotu bez kompromisa.</p>', 
    'https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?auto=format&fit=crop&q=80', 
    true, 
    NOW() - INTERVAL '5 days', 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Prednosti Organske i Prirodne Kozmetike | Maison de MS',
    'Otkrijte zašto je čista, organska kozmetika bolji izbor za vašu kožu. Istražujemo snagu biljnih ulja i nedostatke sintetičkih sastojaka.',
    'organska kozmetika, prirodna njega, bez parabena, ljekovito bilje, održiva ljepota, biokompatibilnost'
),
(
    'Noćna rutina: Tajno oružje za jutarnji sjaj', 
    'nocna-rutina-tajna-sjaja', 
    '<p>San nije važan samo za vaš um, već i za vašu kožu. Tijekom noći, dok tijelo miruje, koža marljivo radi – prelazi iz "faze zaštite" u "fazu obnove". Zato je <strong>noćna njega</strong> najvažniji dio vašeg dana.</p>

    <h2>Zašto je noć ključna?</h2>
    <p>Kroz dan, koža se brani od UV zraka i zagađenja. Noću se metabolizam stanica ubrzava, popravljaju se oštećenja DNK, a trans-epidermalni gubitak vode je najveći. Pravilni proizvodi u ovom periodu djeluju dvostruko jače.</p>

    <h2>Koraci do savršenog jutarnjeg buđenja</h2>

    <h3>1. Dvostruko čišćenje (Double Cleansing)</h3>
    <p>Apsolutni temelj. Prvo koristite uljni čistač da otopite šminku i SPF, a zatim gel ili pjenicu da očistite pore. Odlazak u krevet sa šminkom recept je za akne i preuranjene bore.</p>

    <h3>2. Toniranje</h3>
    <p>Vratite pH balans koži nakon pranja vodom. Tonik priprema kožu da bolje upije serume koji slijede.</p>

    <h3>3. Ciljani tretmani (Serumi)</h3>
    <p>Ovo je trenutak za vaše "teško naoružanje" – kiseline za eksfolijaciju ili retinol za obnovu. Nanesite ih na čisto lice i pričekajte par minuta.</p>

    <h3>4. Zaključavanje vlage</h3>
    <p>Završite bogatom noćnom kremom ili uljem. Ovo stvara okluzivni sloj koji sprječava da vlaga ispari tijekom noći. Naš <em>Maison Midnight Serum</em> formuliran je upravo da podrži ovaj noćni cirkadijalni ritam kože.</p>

    <p>Ujutro ćete primijetiti razliku: koža će biti punija, mekša i blistavija. Dobar san je najbolji kozmetičar, ali dobra noćna rutina je njegova desna ruka.</p>', 
    'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80', 
    true, 
    NOW() - INTERVAL '7 days', 
    'ffe41ce4-4217-4d87-83ab-b7bb61f44841',
    'Idealna Noćna Rutina za Obnovu Kože | Maison de MS',
    'Naučite kako maksimizirati noćnu regeneraciju kože. Koraci za dvostruko čišćenje, odabir noćne kreme i seruma za jutarnji sjaj.',
    'noćna rutina, double cleansing, noćna krema, regeneracija kože, beauty sleep, njega lica navečer'
);
