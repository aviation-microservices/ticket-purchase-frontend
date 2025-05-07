import { Component } from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {SearchbarComponent} from '../searchbar/searchbar.component';
import {RouterOutlet} from '@angular/router';
import {Flight} from '../../model/flight';
import {FlightResultsComponent} from '../flight-results/flight-results.component';
import {FlightDetailsComponent} from '../flight-details/flight-details.component';
import {FlightService} from '../../service/flight.service';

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

  constructor(private flightService: FlightService) {
  }

  onSearch(criteria: { departureAirport: string; arrivalAirport: string; departureDate: string }) {
    console.log('Search criteria:', criteria);

    this.flightService.searchFlights(criteria).subscribe(data => {
      console.log('test');
      this.flights = data;
      this.selectedFlight = null;
      console.log(this.flights);
    })
  }

  onFlightSelect(flight: any){
    this.selectedFlight = flight;
    console.log(this.selectedFlight);
  }
}
