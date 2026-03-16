import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-guarantees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guarantees.component.html',
  styleUrl: './guarantees.component.scss'
})
export class GuaranteesComponent {
  items = [
    {
      icon: 'payment',
      title: 'Paiement à la livraison',
      description: 'Payez en toute sérénité à réception'
    },
    {
      icon: 'delivery',
      title: 'Livraison partout au Maroc',
      description: 'Envoi soigné jusqu\'à chez vous'
    },
    {
      icon: 'warranty',
      title: 'Garantie 7 jours',
      description: 'Satisfait ou échangé sous 7 jours'
    }
  ];
}
