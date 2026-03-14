export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  features: string[];
  longDescription?: string;
  usage?: string;
  benefits?: string[];
  inci?: string;
  isLimited?: boolean;
  available?: boolean;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  quote: string;
}