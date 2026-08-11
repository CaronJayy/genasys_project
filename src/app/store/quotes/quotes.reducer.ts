import { createReducer, on } from '@ngrx/store';
import { Quote } from '../../core/models/quote.model';
import { addQuote, deleteQuote, loadQuotesSuccess, updateQuote } from './quotes.actions';



export interface QuoteState {
  quotes: Quote[];
  loading: boolean;
}

export const initialQuoteState: QuoteState = {
  quotes: [],
  loading: false
};

export const quoteReducer = createReducer(
  initialQuoteState,

  on(loadQuotesSuccess, (state, { quotes }) => ({
    ...state,
    quotes
  })),

  on(addQuote, (state, { quote }) => ({
    ...state,
    quotes: [...state.quotes, quote]
  })),

  on(updateQuote, (state, { quote }) => ({
    ...state,
    quotes: state.quotes.map(existingQuote =>
      existingQuote.id === quote.id
        ? quote
        : existingQuote
    )
  })),

  on(deleteQuote, (state, { id }) => ({
    ...state,
    quotes: state.quotes.filter(
      quote => quote.id !== id
    )
  }))
);