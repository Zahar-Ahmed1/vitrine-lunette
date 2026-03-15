import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-featured-product',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './featured-product.component.html',
  styleUrl: './featured-product.component.scss',
  animations: [
    trigger('fadeUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate('700ms 200ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class FeaturedProductComponent {
  product = {
    name: 'LUNETTE Signature Noir',
    price: 1299,
    currency: 'MAD',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    features: [
      'Protection UV',
      'Monture légère',
      'Design premium'
    ]
  };

  readonly whatsappNumber = '212600000000';
  readonly whatsappMessage = encodeURIComponent(`Bonjour, je suis intéressé par ${this.product.name}.`);

  get whatsappUrl(): string {
    return `https://wa.me/${this.whatsappNumber}?text=${this.whatsappMessage}`;
  }
}
