import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MOCK_CUSTOMERS } from '../../../core/models/data/mock-customers';
import { MOCK_QUOTES } from '../../../core/models/data/mock-quotes';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  private router = inject(Router);
  customerCount = MOCK_CUSTOMERS.length;
  quoteCount = MOCK_QUOTES.length;

}