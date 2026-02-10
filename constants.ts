import { Product, NavigationItem, Testimonial } from './types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Kolekcija', href: '#collection' },
  { label: 'Naša Priča', href: '/about' },
  { label: 'Sastojci', href: '#ingredients' },
  { label: 'Journal', href: '/journal' },
  { label: 'Kontakt', href: '/contact' },
  { label: 'Privatni Klijent', href: '#footer' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: "L'Or Impérial — Crème de Régénération",
    category: 'Njega Lica',
    price: 480,
    description: 'Maison de MS je pažljivo formulisana luksuzna krema za lice koja spaja savremenu peptidnu tehnologiju, optimalnu hidrataciju i bezvremensku eleganciju ruže kako bi koži pružila sofisticiranu negu i zaštitu od savremenih spoljašnjih izazova.',
    longDescription: 'Kombinacija peptida doprinosi zaglađenijem izgledu kože i osećaju elastičnosti, hijaluronska kiselina pomaže održavanju optimalne hidratacije i dugotrajnog komfora, Pullulan prirodni polisaharid, na površini kože stvara nevidljiv, lagan zaštitni film koji pomaže u očuvanju svežeg izgleda kože i doprinosi zaštiti od štetnih uticaja zagađenja iz vazduha i urbanog stresa. Koža deluje zaglađenije, ujednačenije i prijatno zaštićeno tokom celog dana. Formula je oplemenjena ružinom vodom, poznatom po svom osvežavajućem i umirujućem dejstvu, koja koži pruža trenutni osećaj svežine i suptilne mekoće.\n\nNjena savršeno balansirana, svilenkasta tekstura lako se razmazuje, brzo upija i ostavlja kožu mekom, glatkom i vizuelno osveženom, bez masnog ili teškog osećaja. Formula je obogaćena luksuznim parfemom, diskretnim i elegantnim, koji svakodnevnu negu pretvara u ritual čistog uživanja.',
    image: '/images/MS-Cream.png',
    features: ['Peptidna Tehnologija', 'Anti-Pollution', 'Ružina Voda'],
    usage: 'Naneti ujutru i uveče na čistu kožu lica, vrata i dekoltea, blagim masažnim pokretima do potpunog upijanja.',
    benefits: [
      'Zaglađen i negovan izgled kože',
      'Dugotrajan osećaj hidratacije i udobnosti',
      'Anti-pollution efekat za urbani način života',
      'Svilenkast završetak bez težine',
      'Sofisticiran miris i premium tekstura'
    ],
    inci: 'Aqua, Rosa Damascena Hydrosol, Propanediol, Caprylic/Capric Triglycerides, Sweet Almond Oil, Simmondsia chinensis (Jojoba) Seed Oil, Sorbitan olivate, Cetearyl olivate, Cetyl Alcohol, Sodium acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Palmitoyl Tripeptide-5, Acetyl Hexapeptide-8, Glycerin, Trehalose, Urea, Serine, Pentylene Glycol, Glyceryl Polyacrylate, Algin, Caprylyl Glycol, Sodium Hyaluronate, Pullulan, Tocopheryl Acetate, Phenoxyethanol, Allantoin, Ethylhexylglycerin, Parfum, 3-o-Ethyl Ascorbic Acid, Potassium Sorbate, Disodium Phosphate, Potassium Phosphate, Hexyl cinnamal, Benzyl salicylate, Hydroxycitronellal, Acetyl cedrene.'
  },
  {
    id: 'p2',
    name: "Le Sérum Couronne — Elixir Capillaire",
    category: 'Njega Kose',
    price: 350,
    description: 'Luksuzni serum za kosu je pažljivo formulisan da pruži blistav sjaj i savršeno zaglađenu kosu. Formulacija obogaćena arganovim, makadamija i jojoba uljem intenzivno hrani kosu, zaglađuje teksturu i obezbeđuje luksuzni "silky touch" efekat ostavljajući kosu glatkom, sjajnom i negovanom.',
    image: '/images/MS-Serum.png',
    features: ['Arganovo Ulje', 'Makadamija', 'Silky Touch'],
    usage: 'Naneti nekoliko kapi na suvu ili vlažnu kosu, po dužini i krajevima. Ne ispirati. Stilizirati po želji.',
    benefits: [
      'Svilenkasta kosa na dodir',
      'Sjaj koji se vidi',
      'Zaglađena kosa bez težine',
      'Sofisticiran miris koji se nežno zadržava na kosi'
    ],
    inci: 'Aqua, Rosmarinus Officinalis (Rosemary) Leaf Distillate Water, Coco Caprylate/Caprate, Hydrolyzed Silk, Argania Spinosa Kernel Oil, Macadamia Integrifolia Seed Oil, Panthenol, Glycerin, Ethylhexyl Olivate, Sodium Acrylates Copolymer, Polyglyceryl-4 Olivate, Simmondsia chinensis (Jojoba) Seed Oil, Phenoxyethanol, Parfum, Dimethicone, Ethylhexylglycerin, Hexyl cinnamal, Benzyl salicylate, Hydroxycitronellal, Acetyl cedrene.'
  },
  {
    id: 'p3',
    name: "THE PERFECT DUET — Limited Edition",
    category: 'Skin & Hair · Timeless Elegance',
    price: 750,
    description: 'Ovaj duet je više od nege.\n\nTo je ritual tihe elegancije, spoj senzualnosti i tehnologije, dizajniran da osnaži svakodnevni trenutak i pretvori ga u luksuzni doživljaj.',
    longDescription: 'Ovaj duet nije samo nega — to je ritual luksuza i sofisticiranosti.\n\nSvilenkasta krema za lice obogaćena peptidima, hijaluronskom kiselinom i pullulanom zaglađuje kožu, pruža hidrataciju i nežnu zaštitu od urbanih izazova. Ružina voda donosi trenutni osećaj svežine i mekoće.\n\nLuksuzni eliksir za kosu, sa arganovim, makadamija i jojoba uljima stvara pramenove koje je zadovoljstvo dodirnuti: sjajne, mekane i savršeno glatke.\n\nDiskretan, sofisticiran miris prati oba proizvoda — nenametljiv, ali nezaboravan, ostavljajući trajni osećaj tihe elegancije.\n\nZa kožu i kosu koje izgledaju negovano, besprekorno i luksuzno u svakom trenutku.\n\nDiskretan luksuz. Besprekorne teksture.\nZa sve koji biraju kvalitet, osećaj i sofisticiranost u svakom dodiru.',
    image: '/images/MS-Duet.png',
    features: ['Tiha Elegancija', 'Besprekorne Teksture', 'Vidljiva Nega'],
    isLimited: true,
    benefits: [
      'Tiha elegancija',
      'Besprekorne teksture',
      'Vidljivo negovan izgled',
      'Diskretan luksuz koji se oseća, ne objašnjava'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Eleanor V.',
    role: 'Vogue Urednik',
    quote: 'Maison de MS nije samo njega kože; to je arhitektonski trijumf za lice. Jednostavno izvrsno.',
  },
];