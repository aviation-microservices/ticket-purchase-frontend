import {Component, EventEmitter, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-searchbar',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './searchbar.component.html',
  styleUrl: './searchbar.component.css'
})
export class SearchbarComponent {
  departureAirport: string = '';
  arrivalAirport: string = '';
  departureDate: string = '';

  @Output() search = new EventEmitter<{
    departureAirport: string;
    arrivalAirport: string;
    departureDate: string;
  }>();

  searchFlights() {
    if(this.departureAirport && this.arrivalAirport && this.departureDate){
      console.log(`Searching flights from ${this.departureAirport} to ${this.arrivalAirport} on ${this.departureDate}`);
      this.search.emit({
        departureAirport: this.departureAirport,
        arrivalAirport: this.arrivalAirport,
        departureDate: this.departureDate
      });
    } else {
      alert('Please fill all the fields.');
    }
  }
}
