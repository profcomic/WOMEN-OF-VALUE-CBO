import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent {

  testimonials = [
    {
      name: 'Jane A.',
      role: 'Member',
      quote: 'Women Of Value helped me discover my purpose and leadership potential.'
    },
    {
      name: 'Mercy K.',
      role: 'Entrepreneur',
      quote: 'The mentorship and business training transformed my life.'
    },
    {
      name: 'Sarah W.',
      role: 'Community Leader',
      quote: 'WOV has become a beacon of hope and empowerment in our community.'
    }
  ];

}