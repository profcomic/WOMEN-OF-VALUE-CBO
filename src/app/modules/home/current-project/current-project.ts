import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-current-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-project.html',
  styleUrl: './current-project.scss'
})

export class CurrentProjectComponent {

  project = {
    title: 'Women Economic Empowerment Initiative',
    progress: 68,
    beneficiaries: 250,
    target: 500
  };

}