import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
  animations: [
    trigger('slide', [
      transition(':increment', [
        style({ opacity: 0, transform: 'translateX(24px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':decrement', [
        style({ opacity: 0, transform: 'translateX(-24px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  currentIndex = signal(0);
  private intervalId: ReturnType<typeof setInterval> | null = null;

  testimonials = [
    {
      quote: 'Un confort et une finition au top. Je ne porte plus que LUNETTE.',
      author: 'Youssef M.',
      location: 'Casablanca'
    },
    {
      quote: 'Livraison rapide, emballage soigné. Les lunettes sont magnifiques.',
      author: 'Amira K.',
      location: 'Marrakech'
    },
    {
      quote: 'Enfin une marque qui allie design et qualité. Recommandé à 100 %.',
      author: 'Omar T.',
      location: 'Rabat'
    }
  ];

  get current(): (typeof this.testimonials)[0] {
    return this.testimonials[this.currentIndex()];
  }

  next(): void {
    this.currentIndex.update(i => (i + 1) % this.testimonials.length);
  }

  prev(): void {
    this.currentIndex.update(i => (i - 1 + this.testimonials.length) % this.testimonials.length);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }

  ngOnInit(): void {
    this.intervalId = setInterval(() => this.next(), 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }
}
