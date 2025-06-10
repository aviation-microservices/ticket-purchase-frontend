export interface AirportGroup {
  key: string;
  averagePopularity: number;
  flights: any[];
}

export interface WeekGroup {
  key: number;
  averagePopularity: number;
  from: Date;
  to: Date;
}

export interface TopPopularityData {
  topArrivalAirport: AirportGroup[];
  topDepartureAirport: AirportGroup[];
  week: WeekGroup[];
}
