import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { ProductCollectionComponent } from '../../components/product-collection/product-collection.component';
import { TrustComponent } from '../../components/trust/trust.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ProductCollectionComponent,
    TrustComponent,
    TestimonialsComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {}
