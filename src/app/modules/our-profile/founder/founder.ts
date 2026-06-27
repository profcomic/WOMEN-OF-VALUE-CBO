import { Component } from '@angular/core';
import { ProfileHeroComponent } from '../profile-hero/profile-hero';

@Component({
  selector: 'app-founder',
  standalone: true,
  imports: [ProfileHeroComponent],
  templateUrl: './founder.html',
  styleUrl: './founder.scss'
})
export class FounderComponent {}