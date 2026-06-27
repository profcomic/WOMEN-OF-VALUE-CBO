import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-profile-hero',
  standalone: true,
  templateUrl: './profile-hero.html',
  styleUrl: './profile-hero.scss'
})
export class ProfileHeroComponent {

  @Input() title = '';

  @Input() subtitle = '';

  @Input() breadcrumb = '';

}