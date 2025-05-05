import { Component } from '@angular/core';
import {ReservationService} from '../../service/reservation.service';
import {Router} from '@angular/router';
import {OrderService} from '../../service/order.service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent {
  reservation: any;

  constructor(
    public reservationService: ReservationService,
    public orderService: OrderService,
    private router: Router
  ) {
  }

  confirmOrder(){
    // todo api call
    alert('Your order has been confirmed');
    this.orderService.confirmOrder();
    this.reservationService.reset();
    this.router.navigate(['/home']);
  }

  cancelOrder(){
    alert('Your order has been cancelled');
    this.orderService.cancelOrder();
    this.reservationService.reset();
    this.router.navigate(['/home']);
  }
}
