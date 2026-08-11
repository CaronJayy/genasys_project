export interface Quote {
  id: number;
  customerId: number;
  customerFullName: string;
  amount: number;
  status: 'Draft' | 'Pending' | 'Accepted' | 'Rejected';
  createdDate: string;
}