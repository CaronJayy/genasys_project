import { Routes } from '@angular/router';

export const routes: Routes = [
    {
  path: '',
  loadComponent: () =>
    import('./features/dashboard/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
},
    {
        path: 'customers',
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/customers/customers-list/customers-list.component')
                        .then(m => m.CustomersListComponent)
            },
            {
                path: 'new',
                loadComponent: () =>
                    import('./features/customers/customer-form/customer-form.component')
                        .then(m => m.CustomerFormComponent)
            },
            {
                path: 'edit/:id',
                loadComponent: () =>
                    import('./features/customers/customer-form/customer-form.component')
                        .then(m => m.CustomerFormComponent)
            }
        ]
    },
    {
        path: 'quotes',
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/quotes/quotes-list/quotes-list.component')
                        .then(m => m.QuotesListComponent)
            },
            {
                path: 'new',
                loadComponent: () =>
                    import('./features/quotes/quotes-form/quotes-form.component')
                        .then(m => m.QuotesFormComponent)
            },
            {
                path: 'edit/:id',
                loadComponent: () =>
                    import('./features/quotes/quotes-form/quotes-form.component')
                        .then(m => m.QuotesFormComponent)
            }
        ]
    }
];
