import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Flight} from '../../model/flight';
import {SearchbarComponent} from '../searchbar/searchbar.component';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-flight-results',
  standalone: true,
  imports: [
    SearchbarComponent,
    DatePipe
  ],
  templateUrl: './flight-results.component.html',
  styleUrl: './flight-results.component.css'
})
export class FlightResultsComponent {
  @Input() flights: Flight[] = [];
  @Output() selectFlight = new EventEmitter<any>();

  onSelect(flight: any){
    this.selectFlight.emit(flight);
  }
}
