import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import {Passenger} from '../model/passenger';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  selectedFlight: any = null;
  selectedSeats: string[] = [];
  passengers: Passenger[] = [];

  constructor() { }

  startReservation(flight: any){
    this.selectedFlight = flight;
    this.selectedSeats = [];
    this.passengers = [];
  }

  addSeat(seat: string) {
    if (!this.selectedSeats.includes(seat)) {
      this.selectedSeats.push(seat);
    }
  }

  removeSeat(seat: string) {
    this.selectedSeats = this.selectedSeats.filter(s => s !== seat);
  }

  addPassenger(passenger: { firstName: string; lastName: string; dateOfBirth: string }) {
    const guid = uuidv4();
    console.log('Passenger ', guid, ' added to reservation');
    const newPassenger: Passenger = {
      passengerId: guid,
      firstName: passenger.firstName,
      lastName: passenger.lastName,
      dateOfBirth:  passenger.dateOfBirth
    }
    // todo: api call
    this.passengers.push(newPassenger);
  }

  removePassenger(passenger: { passengerId: string; firstName: string; lastName: string; dateOfBirth: string }){
    // todo: api call
    this.passengers = this.passengers.filter(p => p !== passenger);
  }

  getReservation() {
    return {
      flight: this.selectedFlight,
      seats: this.selectedSeats,
      passengers: this.passengers
    };
  }

  confirmReservation(){
    // todo: api call
  }

  reset() {
    this.selectedFlight = null;
    this.selectedSeats = [];
    this.passengers = [];
  }
}
