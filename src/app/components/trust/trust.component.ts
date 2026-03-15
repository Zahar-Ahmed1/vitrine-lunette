import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './trust.component.html',
  styleUrl: './trust.component.scss'
})
export class TrustComponent {
  items = [
    {
      icon: 'shield',
      title: 'Paiement sécurisé',
      description: 'Transactions protégées pour acheter en toute sérénité.'
    },
    {
      icon: 'truck',
      title: 'Livraison partout au Maroc',
      description: 'Envoi soigné et suivi jusqu’à votre adresse.'
    },
    {
      icon: 'badge',
      title: 'Garantie qualité',
      description: 'Produits authentiques et garantie constructeur.'
    }
  ];
}
