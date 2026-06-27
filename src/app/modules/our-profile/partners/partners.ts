import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfileHeroComponent } from "../../our-profile/profile-hero/profile-hero";

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [ProfileHeroComponent, RouterLink],
  templateUrl: './partners.html',
  styleUrl: './partners.scss'
})
export class PartnersComponent {}