export interface NationalityPrediction {
  country_id: string;
  probability: number;
}

export interface NationalityResponse {
  count: number;
  name: string;
  country: NationalityPrediction[];
}