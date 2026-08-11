import { Component, inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { Store } from '@ngrx/store';
import { addCustomer } from '../../../store/customers/customer.actions';
import { Customer } from '../../../core/models/customer.model';
import { Router } from '@angular/router';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  map,
  filter,
  catchError,
  of
} from 'rxjs'; import { DecimalPipe } from '@angular/common';
import { NationalityService } from '../../../core/services/nationality.service';
import { NationalityPrediction } from '../../../core/models/nationality.model';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { UniversityService } from '../../../core/services/university.service';
import { University } from '../../../core/models/university.model';
import { MatSelectModule } from '@angular/material/select';
import { CountryService } from '../../../core/services/country.service';
import {MatCardModule} from '@angular/material/card';
interface NationalityResult extends NationalityPrediction {
  countryName: string;
  flag: string;
}

@Component({
  selector: 'app-customer-form',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    DecimalPipe,
    CommonModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule
],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.css'
})

export class CustomerFormComponent implements OnInit {
  private store = inject(Store);
  private router = inject(Router);
  private universityService = inject(UniversityService);
  private nationalityService = inject(NationalityService);
  nationalityResults: NationalityResult[] = [];
  universities: University[] = [];
  selectedUniversity?: University;
  private countryService = inject(CountryService);

  customerForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9+()\-\s]{7,20}$/)
    ]),
    dateOfBirth: new FormControl('', Validators.required)
  });

  ngOnInit(): void {

    this.customerForm.controls.lastName.valueChanges
      .pipe(
        map(value => value?.trim() ?? ''),
        debounceTime(500),
        distinctUntilChanged(),
        filter(surname => surname.length >= 2),
        switchMap(surname =>
          this.nationalityService.getNationality(surname)
            .pipe(
              catchError(error => {
                return of({
                  count: 0,
                  name: surname,
                  country: []
                });
              })
            )
        ),
        switchMap(response => {
          if (!response.country.length) {
            return of([]);
          }
          return this.countryService
            .getCountries()
            .pipe(
              map(countries => {
                return response.country
                  .slice(0, 5)
                  .map(prediction => {
                    let country = countries.find(
                      country =>
                        country.alpha2Code === prediction.country_id
                    );

                    if (!country) {
                      return null;
                    }
                    return {
                      ...prediction,
                      countryName: country.name,
                      flag: country.flag
                    };
                  })
                  .filter(
                    (result): result is NationalityResult =>
                      result !== null
                  );
              })
            );
        })
      )
      .subscribe(results => {
        this.nationalityResults = results;
      });
  }

  saveCustomer(): void {
    if (this.isUnder18()) {
      this.customerForm.controls.dateOfBirth.setErrors({
        under18: true
      });
    }

    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    let customer = this.customerForm.value as Customer;

    this.store.dispatch(
      addCustomer({ customer })
    );

    this.router.navigate(['/customers']);
  }


  selectNationality(result: NationalityResult): void {
    this.universities = [];
    this.selectedUniversity = undefined;
    this.universityService
      .getUniversities(result.countryName)
      .subscribe({
        next: universities => {
          this.universities = universities;
        },
        error: error => {
          this.universities = [];
        }
      });
  }

  selectUniversity(university: University): void {
    this.selectedUniversity = university;
  }

  isUnder18(): boolean {
    let dob = this.customerForm.controls.dateOfBirth.value;

    if (!dob) {
      return false;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    let monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (
        monthDifference === 0 &&
        today.getDate() < birthDate.getDate()
      )
    ) {
      age--;
    }

    return age < 18;
  }

}
