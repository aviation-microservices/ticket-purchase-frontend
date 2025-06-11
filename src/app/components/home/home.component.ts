import {Component, OnInit} from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {SearchbarComponent} from '../searchbar/searchbar.component';
import {RouterOutlet} from '@angular/router';
import {Flight} from '../../model/flight';
import {FlightResultsComponent} from '../flight-results/flight-results.component';
import {FlightDetailsComponent} from '../flight-details/flight-details.component';
import {FlightService} from '../../service/flight.service';
import {SearchCriteria} from '../../model/search-criteria';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    SearchbarComponent,
    FlightResultsComponent,
    FlightDetailsComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  flights: Flight[] = [];
  selectedFlight: any = null;
  currentPage: number = 1;
  totalPages: number = 1;
  criteria: SearchCriteria;

  constructor(private flightService: FlightService) {
    this.criteria = {
      departureAirport: '',
      arrivalAirport: '',
      departureDate: ''};
  }

  ngOnInit(){
    this.criteria = {
      departureAirport: '',
      arrivalAirport: '',
      departureDate: ''};
    this.loadAllFlights();
  }

  loadAllFlights(page: number = 1): void {
    this.currentPage = page;
    this.flightService.searchFlights({
      departureAirport: '',
      arrivalAirport: '',
      departureDate: ''},
      page
    ).subscribe({
      next: (data) => {
        this.currentPage = data.currentPage;
        this.totalPages = data.maxPage;
        this.flights = data.flights;
        this.selectedFlight = null;
      },
      error: (err) => {
        console.log('Failed to load flights', err);
        this.selectedFlight = null;
      }
    })
  }

  onSearch(criteria: SearchCriteria, page: number) {
    console.log('Search criteria:', criteria);
    this.criteria = criteria;

    if (page >= this.totalPages){
      return;
    }

    this.currentPage = page;
    this.flightService.searchFlights( criteria, page).subscribe(data => {
      console.log(data);
      this.currentPage = data.currentPage;
      this.totalPages = data.maxPage;
      this.flights = data.flights;
      this.selectedFlight = null;
    })
  }

  onFlightSelect(flight: any){
    this.selectedFlight = flight;
    console.log(this.selectedFlight);
  }
}
