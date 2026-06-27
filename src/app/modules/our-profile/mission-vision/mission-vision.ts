import { Component } from '@angular/core';
import { ProfileHeroComponent } from '../profile-hero/profile-hero';

@Component({
  selector: 'app-mission-vision',
  standalone: true,
  imports: [ProfileHeroComponent],
  templateUrl: './mission-vision.html',
  styleUrl: './mission-vision.scss'
})
export class MissionVisionComponent {

}