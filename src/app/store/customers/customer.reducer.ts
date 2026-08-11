import { createReducer, on } from '@ngrx/store';
import { Customer } from '../../core/models/customer.model';
import {
  addCustomer,
  deleteCustomer,
  loadCustomersSuccess,
  updateCustomer
} from './customer.actions';

export interface CustomerState {
  customers: Customer[];
  loading: boolean;
}

export const initialCustomerState: CustomerState = {
  customers: [],
  loading: false
};

export const customerReducer = createReducer(
  initialCustomerState,

  on(loadCustomersSuccess, (state, { customers }) => ({
    ...state,
    customers
  })),

  on(addCustomer, (state, { customer }) => ({
    ...state,
    customers: [...state.customers, customer]
  })),

  on(updateCustomer, (state, { customer }) => ({
    ...state,
    customers: state.customers.map(existingCustomer =>
      existingCustomer.id === customer.id
        ? customer
        : existingCustomer
    )
  })),

  on(deleteCustomer, (state, { id }) => ({
    ...state,
    customers: state.customers.filter(
      customer => customer.id !== id
    )
  }))
);