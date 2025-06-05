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

  finalizeReservation(){
    this.reservationService.finalizeReservation().subscribe({
      next: (response) => {
        console.log('Reservation ', response.reservationId, ' confirmed');
        this.orderService.startOrder(this.reservationService.getReservation(), response.orderId);
        this.router.navigate(['/order']);
        this.reservationService.reset();
      },
      error: (err) =>{
        if(err.status === 404){
          alert('Reservation not found');
          console.log('Reservation not found');
        } else{
          alert('Failed to finalize reservation');
          console.log('Failed to finalize reservation', err);
        }
        this.router.navigate(['/home']);
        this.reservationService.reset();
      }
    });
  }
}
