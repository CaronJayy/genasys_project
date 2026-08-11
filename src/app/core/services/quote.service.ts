import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Quote } from '../models/quote.model';
import { MOCK_QUOTES } from '../models/data/mock-quotes';

@Injectable({
  providedIn: 'root'
})
export class QuoteService {

  getQuotes(): Observable<Quote[]> {
    return of(MOCK_QUOTES);
  }

  addQuote(quote: Quote): Observable<Quote> {
    return of(quote);
  }

  updateQuote(quote: Quote): Observable<Quote> {
    return of(quote);
  }

  deleteQuote(id: number): Observable<number> {
    return of(id);
  }
}