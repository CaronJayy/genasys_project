import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { Country } from '../models/country.model';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);

  private countries$: Observable<Country[]> =
    this.http
      .get<Country[]>(
        'https://countries.dev/countries?fields=name,flag,flags,alpha2Code'
      )
      .pipe(
        shareReplay(1)
      );

  getCountries(): Observable<Country[]> {
    return this.countries$;
  }
}