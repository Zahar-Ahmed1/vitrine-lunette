import { Injectable } from '@angular/core';
import type { Product, ProductCategory } from '../models/product.model';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Elegance',
    price: 299,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    category: 'men',
    description: 'Monture intemporelle pour un style sobre et raffiné. Idéale au quotidien comme en occasion.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&q=80'
    ]
  },
  {
    id: '2',
    name: 'Modern Vision',
    price: 449,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80',
    category: 'women',
    description: 'Lignes contemporaines et confort pour une vision moderne au féminin.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80'
    ]
  },
  {
    id: '3',
    name: 'Professional Edge',
    price: 599,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    category: 'office',
    description: 'Alliance professionnalisme et élégance pour le bureau et les rendez-vous.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80'
    ]
  },
  {
    id: '4',
    name: 'Urban Explorer',
    price: 379,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80',
    category: 'casual',
    description: 'Style décontracté et résistant pour vos journées en ville.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80'
    ]
  },
  {
    id: '5',
    name: 'Signature Noir',
    price: 1299,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    category: 'men',
    description: 'La pièce signature LUNETTE. Finitions luxe et matériaux d’exception.',
    features: ['Protection UV', 'Monture légère', 'Design premium', 'Écrin inclus'],
    galleryImages: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&q=80'
    ]
  },
  {
    id: '6',
    name: 'Golden Hour',
    price: 549,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80',
    category: 'women',
    description: 'Accents dorés et forme ronde pour un look lumineux et distingué.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80'
    ]
  },
  {
    id: '7',
    name: 'Executive Style',
    price: 699,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    category: 'office',
    description: 'Modèle cadre pour les professionnels exigeants.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&q=80',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80'
    ]
  },
  {
    id: '8',
    name: 'Weekend Vibes',
    price: 429,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80',
    category: 'casual',
    description: 'Confort et style pour vos moments de détente.',
    features: ['Protection UV', 'Monture légère', 'Design premium'],
    galleryImages: [
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80'
    ]
  }
];

@Injectable({ providedIn: 'root' })
export class ProductService {
  getAll(): Product[] {
    return [...PRODUCTS];
  }

  getById(id: string): Product | undefined {
    return PRODUCTS.find(p => p.id === id);
  }

  getSimilar(productId: string, category: ProductCategory, limit = 4): Product[] {
    return PRODUCTS
      .filter(p => p.id !== productId && p.category === category)
      .slice(0, limit);
  }
}
