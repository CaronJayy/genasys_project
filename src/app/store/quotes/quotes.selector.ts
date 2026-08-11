import {
  createFeatureSelector,
  createSelector
} from '@ngrx/store';
import { QuoteState } from './quotes.reducer';


export const selectQuoteState =
  createFeatureSelector<QuoteState>('quotes');

export const selectQuotes = createSelector(
  selectQuoteState,
  state => state.quotes
);

export const selectQuotesLoading = createSelector(
  selectQuoteState,
  state => state.loading
);

export const selectQuotesByCustomerId = (customerId: number) =>
  createSelector(
    selectQuotes,
    quotes => quotes.filter(
      quote => quote.customerId === customerId
    )
  );