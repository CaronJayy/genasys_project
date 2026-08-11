import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { NationalizeResponse } from '../models/nationalize.model';

@Injectable({
  providedIn: 'root'
})
export class NationalizeService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://api.nationalize.io';

  predictNationality(
    surname: string
  ): Observable<NationalizeResponse> {

    const params = new HttpParams()
      .set('name', surname);

    return this.http.get<NationalizeResponse>(
      this.apiUrl,
      { params }
    );
  }
}