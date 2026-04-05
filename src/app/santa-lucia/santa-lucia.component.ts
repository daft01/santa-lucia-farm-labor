import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-santa-lucia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './santa-lucia.component.html',
  styleUrl: './santa-lucia.component.scss'
})
export class SantaLuciaComponent {
  scrolled = signal(false);
  mobileMenuOpen = signal(false);
  currentYear = new Date().getFullYear();

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }

  scrollTo(id: string) {
    this.closeMenu();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  services = [
    {
      icon: '🍇',
      title: 'Vineyard Labor',
      desc: 'Pruning, training, harvesting, and canopy management for wineries across the Salinas Valley and beyond.'
    },
    {
      icon: '🍓',
      title: 'Berry Crops',
      desc: 'Skilled pickers and packers for strawberry, raspberry, and blackberry operations throughout the season.'
    },
    {
      icon: '🥬',
      title: 'Leafy Greens',
      desc: 'Efficient crews for lettuce, spinach, kale, and other leafy green harvesting and field prep.'
    },
    {
      icon: '🌾',
      title: 'Row Crops',
      desc: 'Comprehensive labor solutions for all row crop operations including planting, thinning, and harvesting.'
    },
    {
      icon: '🧑‍🌾',
      title: 'Field Supervision',
      desc: 'Experienced supervisors who ensure quality, safety compliance, and maximum productivity on every job.'
    },
    {
      icon: '📋',
      title: 'Labor Contracting',
      desc: 'Full-service agricultural labor contracting — we handle workforce management so you can focus on farming.'
    }
  ];

  stats = [
    { value: '15+', label: 'Years of Experience' },
    { value: '500+', label: 'Workers Placed' },
    { value: '50+', label: 'Farm Partners' },
    { value: '12', label: 'Months a Year' }
  ];
}
