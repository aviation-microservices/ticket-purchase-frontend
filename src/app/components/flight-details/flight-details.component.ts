import {Component, Input} from '@angular/core';
import {Flight} from '../../model/flight';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.css'
})
export class FlightDetailsComponent {
  @Input() flight?: Flight;
}
