import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { ProductService } from '../../services/product.service';
import type { Product, ProductCategory, FilterOption } from '../../models/product.model';

@Component({
  selector: 'app-product-collection',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollRevealDirective],
  templateUrl: './product-collection.component.html',
  styleUrl: './product-collection.component.scss'
})
export class ProductCollectionComponent {
  private productService = inject(ProductService);

  activeFilter = signal<'all' | ProductCategory>('all');

  filters: FilterOption[] = [
    { value: 'all', label: 'Tous' },
    { value: 'men', label: 'Hommes' },
    { value: 'women', label: 'Femmes' },
    { value: 'office', label: 'Bureau' },
    { value: 'casual', label: 'Casual' }
  ];

  products = this.productService.getAll();

  filteredProducts = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return this.products;
    return this.products.filter(p => p.category === filter);
  });

  categorySlug(category: ProductCategory): string {
    return category.toUpperCase();
  }

  setFilter(value: 'all' | ProductCategory): void {
    this.activeFilter.set(value);
  }
}
