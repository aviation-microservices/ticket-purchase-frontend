import { Component } from '@angular/core';
import {ReservationService} from '../../service/reservation.service';
import {PassengerFormComponent} from '../passenger-form/passenger-form.component';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [
    PassengerFormComponent
  ],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent {
  constructor(public reservationService: ReservationService) {
  }

  confirmReservation(){
    const reservation = this.reservationService.getReservation();
    this.reservationService.confirmReservation();
    console.log('Reservation ', reservation, ' confirmed');
    this.reservationService.reset();
  }
}
