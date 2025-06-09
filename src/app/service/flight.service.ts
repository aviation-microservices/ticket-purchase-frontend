import { Injectable } from '@angular/core';
import {Observable, of} from 'rxjs';
import {HttpClient, HttpParams} from '@angular/common/http';
import {environment} from '../../environments/environment.development';
import {Flight} from '../model/flight';
import {SearchCriteria} from '../model/search-criteria';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  constructor(private http: HttpClient) { }

  searchFlights(criteria: SearchCriteria, page: number = 1): Observable<Flight[]>
  {
    let params = new HttpParams();
    if(criteria.departureAirport){
      params = params.set('from', criteria.departureAirport);
    }
    if(criteria.arrivalAirport){
      params = params.set('to', criteria.arrivalAirport);
    }
    if(criteria.departureDate){
      params = params.set('departureDate', criteria.departureDate);
    }
    if(page){
      params = params.set('page', page.toString());
    }

    return this.http.get<Flight[]>(`${environment.flightsApi}/flight`, {params})
    // const flights = [
    //   {
    //     flightId: '1111',
    //     departureAirport: criteria.departureAirport,
    //     arrivalAirport: criteria.arrivalAirport,
    //     departureDate: criteria.departureDate,
    //     arrivalDate: criteria.departureDate,
    //     adultPrice: 350,
    //     childPrice: 300,
    //     availableSeats: 100,
    //     airplaneId: 'AIR1'
    //   },
    //   {
    //     flightId: '2222',
    //     departureAirport: criteria.departureAirport,
    //     arrivalAirport: criteria.arrivalAirport,
    //     departureDate: criteria.departureDate,
    //     arrivalDate: criteria.departureDate,
    //     adultPrice: 350,
    //     childPrice: 300,
    //     availableSeats: 100,
    //     airplaneId: 'AIR2'
    //   }
    // ];

    //return of(flights);
  }
}
