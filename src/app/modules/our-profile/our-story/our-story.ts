import { Component } from '@angular/core';
import { ProfileHeroComponent } from '../profile-hero/profile-hero';

@Component({
  selector: 'app-our-story',
  standalone: true,
  imports: [ProfileHeroComponent],
  templateUrl: './our-story.html',
  styleUrl: './our-story.scss'
})
export class OurStoryComponent {}