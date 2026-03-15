import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import type { Product, ProductCategory } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: Product | undefined;
  similarProducts: Product[] = [];
  /** Image principale affichée (cliquable depuis les miniatures) */
  selectedImage = signal<string>('');

  private readonly whatsappNumber = '212600000000';

  constructor() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.product = this.productService.getById(id);
        if (this.product) {
          this.selectedImage.set(this.product.image);
          this.similarProducts = this.productService.getSimilar(
            this.product.id,
            this.product.category,
            4
          );
        }
      }
    });
  }

  /** Les 3 images de la galerie sous l'image principale */
  get galleryImages(): string[] {
    return this.product?.galleryImages ?? [];
  }

  setSelectedImage(src: string): void {
    this.selectedImage.set(src);
  }

  categoryLabel(category: ProductCategory): string {
    const labels: Record<ProductCategory, string> = {
      men: 'Hommes',
      women: 'Femmes',
      office: 'Bureau',
      casual: 'Casual'
    };
    return labels[category];
  }

  getWhatsAppUrl(): string {
    if (!this.product) return '#';
    const text = encodeURIComponent(
      `Bonjour, je suis intéressé par ${this.product.name} (${this.product.price} ${this.product.currency}).`
    );
    return `https://wa.me/${this.whatsappNumber}?text=${text}`;
  }
}
