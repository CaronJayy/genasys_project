import { createAction, props } from '@ngrx/store';
import { Quote } from '../../core/models/quote.model';

export const loadQuotes = createAction(
  '[Quotes] Load Quotes'
);

export const loadQuotesSuccess = createAction(
  '[Quotes] Load Quotes Success',
  props<{ quotes: Quote[] }>()
);

export const addQuote = createAction(
  '[Quotes] Add Quote',
  props<{ quote: Quote }>()
);

export const updateQuote = createAction(
  '[Quotes] Update Quote',
  props<{ quote: Quote }>()
);

export const deleteQuote = createAction(
  '[Quotes] Delete Quote',
  props<{ id: number }>()
);