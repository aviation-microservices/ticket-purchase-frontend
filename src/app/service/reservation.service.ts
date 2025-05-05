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
    console.log('Reservation started for flight ', flight.flightId);
  }

  assignRandomSeatForPassenger(rows: number = 20, seatsPerRow: string[] = ['A', 'B', 'C', 'D', 'E', 'F']) {
    const totalPossible = rows * seatsPerRow.length;

    if (this.selectedSeats.length >= totalPossible) {
      console.log('Not enough seats available');
      return;
    }

    const generateSeat = () => {
      const row = Math.floor(Math.random() * rows) + 1;
      const seat = seatsPerRow[Math.floor(Math.random() * seatsPerRow.length)];
      return `${row}${seat}`;
    };

    let newSeat: string;
    do {
      newSeat = generateSeat();
    } while (this.selectedSeats.includes(newSeat));

    this.selectedSeats.push(newSeat);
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
    this.assignRandomSeatForPassenger();
  }

  removePassenger(passenger: { passengerId: string; firstName: string; lastName: string; dateOfBirth: string }){
    // todo: api call
    this.passengers = this.passengers.filter(p => p !== passenger);
    this.selectedSeats.pop();
    console.log('Removed passenger ', passenger.passengerId, 'from reservation')
  }

  getReservation() {
    return {
      flight: this.selectedFlight,
      seats: this.selectedSeats,
      passengers: this.passengers
    };
  }

  confirmReservation(){
    const guid = uuidv4();
    // todo: api call
    console.log('Reservation', guid, ' for flight ',this.selectedFlight.flightId, ' confirmed');
  }

  reset() {
    this.selectedFlight = null;
    this.selectedSeats = [];
    this.passengers = [];
  }
}
