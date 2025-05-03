import { Component } from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {SearchbarComponent} from '../searchbar/searchbar.component';
import {RouterOutlet} from '@angular/router';
import {Flight} from '../../model/flight';
import {FlightResultsComponent} from '../flight-results/flight-results.component';
import {FlightDetailsComponent} from '../flight-details/flight-details.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    SearchbarComponent,
    RouterOutlet,
    FlightResultsComponent,
    FlightDetailsComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  flights: Flight[] = [];
  selectedFlight: any = null;

  onSearch(criteria: { departureAirport: string; arrivalAirport: string; departureDate: string }) {
    console.log('Search criteria:', criteria);

    this.flights = [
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
  }

  onFlightSelect(flight: any){
    console.log(this.selectedFlight);
    this.selectedFlight = flight;

  }
}
