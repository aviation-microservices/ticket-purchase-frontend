import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class OrderService {
  reservation: any = null;
  orderDate: Date = new Date();
  price: number = 0.0;

  constructor() { }

  startOrder(reservation: any){
    // todo api call
    this.reservation = reservation;
    this.orderDate = new Date();
    this.price = this.calculatePrice();
  }

  confirmOrder(){
    // todo api call
  }

  cancelOrder(){
    // todo api call
  }

  calculatePrice(){
    // todo total price

  //   let amount = 0.0;
  //   for(var p of this.reservation.passengers){
  //     amount += p.ticketPrice;
  //   }
  //   return amount;
    return 1000.0;
  }
}
