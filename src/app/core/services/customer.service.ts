import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Customer } from '../models/customer.model';
import { MOCK_CUSTOMERS } from '../models/data/mock-customers';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  getCustomers(): Observable<Customer[]> {
    return of(MOCK_CUSTOMERS);
  }

  addCustomer(customer: Customer): Observable<Customer> {
    return of(customer);
  }

  updateCustomer(customer: Customer): Observable<Customer> {
    return of(customer);
  }

  deleteCustomer(id: number): Observable<number> {
    return of(id);
  }
}