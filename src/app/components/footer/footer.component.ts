import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'WhatsApp', href: 'https://wa.me/212600000000', icon: 'whatsapp' }
  ];

  contact = {
    email: 'contact@lunette.ma',
    phone: '+212 600 000 000',
    address: 'Casablanca, Maroc'
  };
}
