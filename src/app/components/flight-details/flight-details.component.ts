import {Component, Input} from '@angular/core';
import {Flight} from '../../model/flight';
import {DatePipe} from '@angular/common';
import {Router} from '@angular/router';
import {ReservationService} from '../../service/reservation.service';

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

  constructor(
    private reservationService: ReservationService,
    private router: Router) {
  }

  goToReservation(flight: any){
    console.log(flight);
    this.reservationService.startReservation(this.flight);
    this.router.navigate(['/reservation']);
  }
}
