import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { University } from '../models/university.model';

@Injectable({
  providedIn: 'root'
})
export class UniversityService {

  private http = inject(HttpClient);

  getUniversities(country: string): Observable<University[]> {
    const params = new HttpParams()
      .set('country', country);

    return this.http.get<University[]>(
      'http://universities.hipolabs.com/search',
      { params }
    );
  }
}