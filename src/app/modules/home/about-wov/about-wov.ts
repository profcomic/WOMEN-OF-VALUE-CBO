import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-wov',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-wov.html',
  styleUrl: './about-wov.scss'
})
export class AboutWovComponent {

  pillars = [
    {
      title: 'Spiritual Empowerment',
      icon: 'bi bi-stars',
      description:
        'Guiding women to grow in faith, purpose, and godly leadership.'
    },
    {
      title: 'Social Transformation',
      icon: 'bi bi-people-fill',
      description:
        'Building supportive communities through mentorship and networking.'
    },
    {
      title: 'Economic Empowerment',
      icon: 'bi bi-graph-up-arrow',
      description:
        'Equipping women with skills and opportunities for financial independence.'
    }
  ];

}