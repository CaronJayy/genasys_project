import { inject, Injectable } from '@angular/core';

import {
  Actions,
  createEffect,
  ofType
} from '@ngrx/effects';

import {
  catchError,
  map,
  of,
  switchMap
} from 'rxjs';


import { QuoteService } from '../../core/services/quote.service';
import { loadQuotes, loadQuotesSuccess, addQuote, updateQuote, deleteQuote } from './quotes.actions';

@Injectable()
export class QuoteEffects {
  private actions$ = inject(Actions)

  constructor(
  //  private actions$: Actions,
    private quoteService: QuoteService
  ) {}

  loadQuotes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadQuotes),

      switchMap(() =>
        this.quoteService.getQuotes().pipe(

          map(quotes =>
            loadQuotesSuccess({ quotes })
          ),

          catchError(() =>
            of(loadQuotesSuccess({ quotes: [] }))
          )
        )
      )
    )
  );

  addQuote$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addQuote),

      switchMap(({ quote }) =>
        this.quoteService.addQuote(quote).pipe(
          map(() => loadQuotes())
        )
      )
    )
  );

  updateQuote$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateQuote),

      switchMap(({ quote }) =>
        this.quoteService.updateQuote(quote).pipe(
          map(() => loadQuotes())
        )
      )
    )
  );

  deleteQuote$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteQuote),

      switchMap(({ id }) =>
        this.quoteService.deleteQuote(id).pipe(
          map(() => loadQuotes())
        )
      )
    )
  );
}