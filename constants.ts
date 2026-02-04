import { Product, NavigationItem, Testimonial } from './types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Kolekcija', href: '#collection' },
  { label: 'Naša Priča', href: '#story' },
  { label: 'Sastojci', href: '#ingredients' },
  { label: 'Journal', href: '/journal' },
  { label: 'Privatni Klijent', href: '#footer' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'L’Or Impérial — Crème de Régénération',
    category: 'Ćelijska Obnova',
    price: 480,
    description: 'Vrhunac dostignuća laboratorije Maison. Ova hiper-koncentrisana emulzija koristi provodljivu snagu 24-karatnog koloidnog zlata kako bi duboko u dermis dopremila naš zaštićeni bio-morski kompleks. Temeljno restrukturira barijeru kože, poništavajući vidljive znakove starenja dok pruža trenutnu, eteričnu blistavost.',
    image: 'https://i.postimg.cc/L5JzjcRq/Cream.jpg',
    features: ['24k Koloidno Zlato', 'Crna Baccara Ruža', 'Obnova Lipidne Barijere'],
  },
  {
    id: 'p2',
    name: 'Le Sérum Couronne — Elixir Capillaire',
    category: 'Revitalizacija Kose',
    price: 350,
    description: 'Transformativni eliksir za krunu koju nosite svakodnevno. Prožet matičnim stanicama hladno prešanog argana i tečnim zlatom, ovaj lagani serum zatvara kutikulu, pruža sjaj poput ogledala i jača vlakna kose iznutra. Dizajniran da vrati dostojanstvo i vitalnost oštećenoj kosi.',
    image: 'https://i.postimg.cc/VNznKr1Z/Serum.jpg',
    features: ['Matične Ćelije Argana', 'Tečno Zlato', 'Jačanje Vlakana'],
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