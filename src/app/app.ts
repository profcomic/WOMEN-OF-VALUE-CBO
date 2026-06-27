import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavbarComponent } from './universals/navbar/navbar';
import { ReachOutComponent } from './universals/reach-out/reach-out';
import { SocialSidebarComponent } from './universals/social-sidebar/social-sidebar';
import { FooterComponent } from './universals/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    ReachOutComponent,
    SocialSidebarComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {}