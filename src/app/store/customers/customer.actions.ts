import { createAction, props } from '@ngrx/store';
import { Customer } from '../../core/models/customer.model';

export const loadCustomers = createAction(
  '[Customers] Load Customers'
);

export const loadCustomersSuccess = createAction(
  '[Customers] Load Customers Success',
  props<{ customers: Customer[] }>()
);

export const addCustomer = createAction(
  '[Customers] Add Customer',
  props<{ customer: Customer }>()
);

export const updateCustomer = createAction(
  '[Customers] Update Customer',
  props<{ customer: Customer }>()
);

export const deleteCustomer = createAction(
  '[Customers] Delete Customer',
  props<{ id: number }>()
);