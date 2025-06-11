import {Component, OnInit} from '@angular/core';
import {ReservationService} from '../../service/reservation.service';
import {Router} from '@angular/router';
import {OrderService} from '../../service/order.service';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit {
  reservation: any;
  orderConfirmed: boolean = false;

  constructor(
    public reservationService: ReservationService,
    public orderService: OrderService,
    private router: Router
  ) {
  }

  ngOnInit(){
    this.orderConfirmed = false;
  }

  confirmOrder(){
    //alert('Your order has been confirmed');
    this.orderService.confirmOrder();
    this.reservationService.reset();
    this.orderConfirmed = true;
    //this.router.navigate(['/home']);
  }

  cancelOrder(){
    alert('Your order has been cancelled');
    this.orderService.cancelOrder();
    this.reservationService.reset();
    this.orderConfirmed = false;
    this.router.navigate(['/home']);
  }
}
