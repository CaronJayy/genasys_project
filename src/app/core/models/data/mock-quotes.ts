import { Quote } from '../quote.model';

export const MOCK_QUOTES: Quote[] = [
  {
    id: 1001,
    customerId: 1,
    customerFullName: 'John Smith',
    amount: 12500,
    status: 'Pending',
    createdDate: '2026-08-01'
  },
  {
    id: 1002,
    customerId: 2,
    customerFullName: 'Sarah Jones',
    amount: 18750,
    status: 'Accepted',
    createdDate: '2026-08-02'
  },
  {
    id: 1003,
    customerId: 1,
    customerFullName: 'John Smith',
    amount: 9500,
    status: 'Draft',
    createdDate: '2026-08-05'
  },
  {
    id: 1004,
    customerId: 3,
    customerFullName: 'David Williams',
    amount: 22000,
    status: 'Rejected',
    createdDate: '2026-08-06'
  }
];