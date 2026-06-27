import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-growth-ladder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './growth-ladder.html',     
  styleUrls: ['./growth-ladder.scss']       
})
export class GrowthLadderComponent {      
  eligibilityForm: FormGroup;
  verificationResult: boolean | null = null;

  constructor(private fb: FormBuilder) {
    this.eligibilityForm = this.fb.group({
      isAdultOrYouth: [false, Validators.requiredTrue],
      isSoundMind: [false, Validators.requiredTrue],
      subscribesObjectives: [false, Validators.requiredTrue],
      willingToGuarantee: [false, Validators.requiredTrue]
    });
  }

  checkStatus() {
    this.verificationResult = this.eligibilityForm.valid;
  }
}