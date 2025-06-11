import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class OrderService {
  orderId: string = '';
  reservation: any = null;
  orderDate: Date = new Date();
  price: number = 0.0;

  constructor(private http: HttpClient) { }

  startOrder(reservation: any, orderId: string){
    this.orderId = orderId;
    this.reservation = reservation;
    this.orderDate = new Date();
    this.price = this.calculatePrice();
  }

  confirmOrder(){
    this.http.get(`${environment.ordersApi}/${this.orderId}/ConfirmOrder`);
    console.log(`Order ${this.orderId} confirmed`);
    this.reset();
  }

  cancelOrder(){
    this.http.get(`${environment.ordersApi}/${this.orderId}/Cancel`);
    this.reset();
  }

  calculatePrice(){
    let amount = 0.0;
    let multiplier = 1.0;
    for(var p of this.reservation.passengers){
      multiplier = 1.0;
      if(this.calculateAge(p.dateOfBirth) < 12) {
        multiplier = 0.5;
      }
      amount += multiplier * this.reservation.flight.adultPrice;
    }
    return amount;
  }

  calculateAge(dateOfBirth: string): number {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  }

  reset(){
    this.orderId = '';
    this.reservation = null;
    this.orderDate = new Date();
    this.price = 0.0;
  }
}
