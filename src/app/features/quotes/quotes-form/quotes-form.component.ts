import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-quote-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './quotes-form.component.html',
  styleUrl: './quotes-form.component.css'
})

export class QuotesFormComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  quoteForm = this.fb.group({
    customerId: ['', Validators.required],
    customerFullName: ['', Validators.required],
    amount: [null, [Validators.required, Validators.min(0)]],
    status: ['Draft', Validators.required]
  });

  save(): void {
    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }
    this.router.navigate(['/quotes']);
  }

  cancel(): void {
    this.router.navigate(['/quotes']);
  }
}