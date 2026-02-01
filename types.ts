export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  features: string[];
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