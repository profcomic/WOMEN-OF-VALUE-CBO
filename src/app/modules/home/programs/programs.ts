
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-programs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './programs.html',
  styleUrl: './programs.scss'
})
export class ProgramsComponent {

  programs = [
    'Workshops & Seminars',
    'Youth Mentorship',
    'Single Mother Support',
    'Entrepreneurship Training',
    'School of Ministry',
    'Prayer Mentorship',
    'Health Advisory',
    'Leadership Development'
  ];

}