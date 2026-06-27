// src/app/modules/home/home.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';


import { FounderComponent } from './founder/founder';
import { AboutWovComponent } from './about-wov/about-wov';
import { CurrentProjectComponent } from './current-project/current-project';
import { ProgramsComponent } from './programs/programs';
import { SkillsComponent } from './skills/skills';
import { WhyWovComponent } from './why-wov/why-wov';
import { TestimonialsComponent } from './testimonials/testimonials';
import { GalleryComponent } from './gallery/gallery';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FounderComponent,
    AboutWovComponent,
    CurrentProjectComponent,
    ProgramsComponent,
    SkillsComponent,
    WhyWovComponent,
    TestimonialsComponent,
    GalleryComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {}