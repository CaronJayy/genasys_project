import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { Customer } from '../../../core/models/customer.model';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MOCK_CUSTOMERS } from '../../../core/models/data/mock-customers';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { loadCustomers} from '../../../store/customers/customer.actions';
import {  selectCustomers} from '../../../store/customers/customer.selectors';
import {MatCardModule} from '@angular/material/card';
import {  deleteCustomer as deleteCustomerAction} from '../../../store/customers/customer.actions';
@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSortModule,
    MatButtonModule,
    RouterLink,
    MatCardModule
  ],
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.css'
})
export class CustomersListComponent implements OnInit, AfterViewInit {
  customers$!: Observable<Customer[]>;
  customers: Customer[] = MOCK_CUSTOMERS;
  dataSource = new MatTableDataSource<Customer>(MOCK_CUSTOMERS);

  displayedColumns: string[] = [
    'id',
    'firstName',
    'lastName',
    'email',
    'phone',
    'actions'
  ];
  @ViewChild(MatSort) sort!: MatSort;
  constructor(private store: Store) { }

  ngOnInit(): void {
    this.store.dispatch(loadCustomers());
    this.customers$ = this.store.select(selectCustomers);
    this.customers$.subscribe(customers => {
      this.dataSource.data = customers;
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event): void {
    let input = event.target as HTMLInputElement;

    this.dataSource.filter = input.value.trim().toLowerCase();
  }

  deleteCustomer(id: number): void {
    let confirmed = confirm(
      'Are you sure you want to delete this customer?'
    );

    if (!confirmed) {
      return;
    }

    this.store.dispatch(
      deleteCustomerAction({ id })
    );
  }
}
