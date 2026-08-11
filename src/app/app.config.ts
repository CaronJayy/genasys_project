import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { customerReducer } from './store/customers/customer.reducer';
import { CustomerEffects } from './store/customers/customer.effects';
import { provideEffects } from '@ngrx/effects';
import { quoteReducer } from './store/quotes/quotes.reducer';
import { QuoteEffects } from './store/quotes/quotes.effects';
import { provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideHttpClient(),
    provideStore({
      customers: customerReducer,
      quotes: quoteReducer

    }),
    provideEffects(CustomerEffects, QuoteEffects)
  ]
};
