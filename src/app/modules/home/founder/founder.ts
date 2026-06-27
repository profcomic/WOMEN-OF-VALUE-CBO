import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-founder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './founder.html',
  styleUrl: './founder.scss'
})
export class FounderComponent {

  founder = {
    name: "Rev. Lorine P. Ang'ana",
    title: "Founder & Director",
    image: "assets/images/founder.jpg",
    quote: "Every woman carries immense value and purpose. Together we can transform communities and generations."
  };

}