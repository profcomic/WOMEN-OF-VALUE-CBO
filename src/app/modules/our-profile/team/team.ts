import { Component } from '@angular/core';
import { ProfileHeroComponent } from "../../our-profile/profile-hero/profile-hero";

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [ProfileHeroComponent],
  templateUrl: './team.html',
  styleUrl: './team.scss'
})
export class TeamComponent {}