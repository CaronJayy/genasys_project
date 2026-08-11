export interface NationalizeCountryPrediction {
  country_id: string;
  probability: number;
}

export interface NationalizeResponse {
  name: string;
  country: NationalizeCountryPrediction[];
}