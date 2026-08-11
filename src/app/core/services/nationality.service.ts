import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NationalityResponse } from '../models/nationality.model';

@Injectable({
  providedIn: 'root'
})
export class NationalityService {

  private http = inject(HttpClient);

  getNationality(surname: string): Observable<NationalityResponse> {
    const params = new HttpParams()
      .set('name', surname);

    return this.http.get<NationalityResponse>(
      'https://api.nationalize.io',
      { params }
    );
  }
}