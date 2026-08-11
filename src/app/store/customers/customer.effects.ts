import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';

import {
  addCustomer,
  deleteCustomer,
  loadCustomers,
  loadCustomersSuccess,
  updateCustomer
} from './customer.actions';

import { CustomerService } from '../../core/services/customer.service';

@Injectable()
export class CustomerEffects {

  private actions = inject(Actions)
  constructor(
    private customerService: CustomerService
  ) {}
  
  loadCustomers$ = createEffect(() =>
    this.actions.pipe(
      ofType(loadCustomers),
      switchMap(() =>
        this.customerService.getCustomers().pipe(
          map(customers =>
            loadCustomersSuccess({ customers })
          ),
          catchError(() => of(
            loadCustomersSuccess({ customers: [] })
          ))
        )
      )
    )
  );

  addCustomer$ = createEffect(() =>
    this.actions.pipe(
      ofType(addCustomer),
      switchMap(({ customer }) =>
        this.customerService.addCustomer(customer).pipe(
          map(() => loadCustomers())
        )
      )
    )
  );

  updateCustomer$ = createEffect(() =>
    this.actions.pipe(
      ofType(updateCustomer),
      switchMap(({ customer }) =>
        this.customerService.updateCustomer(customer).pipe(
          map(() => loadCustomers())
        )
      )
    )
  );

  deleteCustomer$ = createEffect(() =>
    this.actions.pipe(
      ofType(deleteCustomer),
      switchMap(({ id }) =>
        this.customerService.deleteCustomer(id).pipe(
          map(() => loadCustomers())
        )
      )
    )
  );
}