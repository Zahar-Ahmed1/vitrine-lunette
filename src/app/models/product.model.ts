export type ProductCategory = 'men' | 'women' | 'office' | 'casual';

export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  category: ProductCategory;
  description?: string;
  features?: string[];
  /** 3 images affichées sous l'image principale sur la page détail */
  galleryImages?: string[];
}

export interface FilterOption {
  value: 'all' | ProductCategory;
  label: string;
}
