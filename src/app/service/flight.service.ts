import { Injectable } from '@angular/core';
import {of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  constructor() { }

  searchFlights(criteria: {
    departureAirport: string;
    arrivalAirport: string;
    departureDate: string;
  }){
    const flights = [
      {
        flightId: '1111',
        departureAirport: criteria.departureAirport,
        arrivalAirport: criteria.arrivalAirport,
        departureDate: criteria.departureDate,
        arrivalDate: criteria.departureDate,
        adultPrice: 350,
        childPrice: 300,
        availableSeats: 100,
        airplaneId: 'AIR1'
      },
      {
        flightId: '2222',
        departureAirport: criteria.departureAirport,
        arrivalAirport: criteria.arrivalAirport,
        departureDate: criteria.departureDate,
        arrivalDate: criteria.departureDate,
        adultPrice: 350,
        childPrice: 300,
        availableSeats: 100,
        airplaneId: 'AIR2'
      }
    ];

    return of(flights);
  }
}
