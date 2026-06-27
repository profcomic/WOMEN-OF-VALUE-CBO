import { Component } from '@angular/core';
import { ProfileHeroComponent } from '../../profile-hero/profile-hero';

@Component({
  selector: 'app-code-of-conduct',
  standalone: true,
  imports: [ProfileHeroComponent],
  templateUrl: './code-of-conduct.html',
  styleUrl: './code-of-conduct.scss'
})
export class CodeOfConductComponent {}