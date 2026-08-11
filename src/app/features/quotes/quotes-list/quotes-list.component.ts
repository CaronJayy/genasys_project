import { AfterViewInit, Component, inject, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { Quote } from '../../../core/models/quote.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectQuotes, selectQuotesByCustomerId } from '../../../store/quotes/quotes.selector';
import { loadQuotes } from '../../../store/quotes/quotes.actions';

@Component({
  selector: 'app-quotes-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSortModule,
    RouterLink
  ],
  templateUrl: './quotes-list.component.html',
  styleUrl: './quotes-list.component.css'
})
export class QuotesListComponent implements OnInit, AfterViewInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  dataSource = new MatTableDataSource<Quote>([]);
  displayedColumns = [
    'id',
    'customerFullName',
    'amount',
    'status',
    'createdDate',
    'actions'
  ];

  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.store.dispatch(loadQuotes());
    this.route.queryParams.subscribe(params => {
      let customerId = params['customerId'];
      if (customerId) {
        this.store
          .select(
            selectQuotesByCustomerId(
              Number(customerId)
            )
          )
          .subscribe(quotes => {
            this.dataSource.data = quotes;
          });

      } else {
        this.store
          .select(selectQuotes)
          .subscribe(quotes => {
            this.dataSource.data = quotes;
          });
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event): void {
    let input = event.target as HTMLInputElement;
    this.dataSource.filter = input.value.trim().toLowerCase();
  }

}
