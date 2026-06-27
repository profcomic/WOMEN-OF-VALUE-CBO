import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-wov',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-wov.html',
  styleUrl: './why-wov.scss'
})
export class WhyWovComponent {

  reasons = [
    {
      title: 'Registered CBO',
      description: 'Legally recognized and structured for community impact.'
    },
    {
      title: 'Leadership Development',
      description: 'Building confident women leaders for today and tomorrow.'
    },
    {
      title: 'Faith-Based Foundation',
      description: 'Grounded in integrity, purpose and service.'
    },
    {
      title: 'Community Impact',
      description: 'Creating measurable transformation in families and communities.'
    },
    {
      title: 'Strong Network',
      description: 'Connecting women with mentors, opportunities and partnerships.'
    },
    {
      title: 'Inclusive Growth',
      description: 'Supporting women from different backgrounds and stages of life.'
    }
  ];

}