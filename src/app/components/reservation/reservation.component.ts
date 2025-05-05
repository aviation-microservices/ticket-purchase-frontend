import { Component } from '@angular/core';
import {ReservationService} from '../../service/reservation.service';
import {PassengerFormComponent} from '../passenger-form/passenger-form.component';
import {Router} from '@angular/router';
import {OrderService} from '../../service/order.service';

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
  constructor(
    public reservationService: ReservationService,
    public orderService: OrderService,
    private router: Router
  ) {
  }

  confirmReservation(){
    const reservation = this.reservationService.getReservation();
    this.reservationService.confirmReservation();
    console.log('Reservation ', reservation, ' confirmed');
    this.orderService.startOrder(this.reservationService.getReservation());
    this.router.navigate(['/order']);
    this.reservationService.reset();
  }
}
