import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import {Passenger} from '../model/passenger';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.development';
import {MakeReservationRequest} from '../model/make-reservation-request';
import {AddPassengerRequest} from '../model/add-passenger-request';
import {Observable} from 'rxjs';
import {FinalizeReservationResponse} from '../model/finalize-reservation-response';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  reservationId: string = '';
  selectedFlight: any = null;
  selectedSeats: string[] = [];
  passengers: Passenger[] = [];

  constructor(private http: HttpClient) { }

  startReservation(flight: any) {
    this.selectedFlight = flight;
    this.selectedSeats = [];
    this.passengers = [];

    const request: MakeReservationRequest = {
      ReservationDate: new Date().toISOString(),
      UserId: localStorage.getItem('userId')!,
      FlightId: this.selectedFlight.id
    };
    console.log(request);
    this.http.post<string>(`${environment.reservationsApi}/Reservation/Make`, request).subscribe({
      next: (reservationId) => {
        this.reservationId = reservationId;
        localStorage.setItem('reservationId', reservationId);
        console.log(`Reservation ${reservationId} started`);
      },
      error: () => {
        console.log('Failed to start reservation');
      }
    });
  }

  assignRandomSeatForPassenger(rows: number = 20, seatsPerRow: string[] = ['A', 'B', 'C', 'D', 'E', 'F']): string {
    if (this.selectedFlight.availableSeats <= 0) {
      console.log('Not enough seats available');
      return "";
    }

    const generateSeat = () => {
      const row = Math.floor(Math.random() * rows) + 1;
      const seat = seatsPerRow[Math.floor(Math.random() * seatsPerRow.length)];
      return `${row}${seat}`;
    };

    let newSeat: string = '';
    do {
      newSeat = generateSeat();
    } while (this.selectedSeats.includes(newSeat));

    this.selectedSeats.push(newSeat);
    return newSeat;
  }

  addPassenger(passenger: { firstName: string; lastName: string; dateOfBirth: string }) {
    const seat = this.assignRandomSeatForPassenger();
    const request: AddPassengerRequest = {
      reservationId: this.reservationId,
      firstName: passenger.firstName,
      lastName: passenger.lastName,
      dateOfBirth: passenger.dateOfBirth,
      seat: seat
    };

    this.http.post<string>(`${environment.reservationsApi}/Passenger/Add`, request).subscribe({
      next: (response: string) => {
        const match = response.match(/[0-9a-fA-F-]{36}/); // match GUID
        const passengerId = match ? match[0] : "";
        const newPassenger: Passenger = {
          passengerId: passengerId,
          firstName: passenger.firstName,
          lastName: passenger.lastName,
          dateOfBirth: passenger.dateOfBirth,
          seat: seat
        }
        this.passengers.push(newPassenger);
      },
      error: () => {
        console.log('Failed to add passenger');
      }
    });

  }

  removePassenger(passenger: Passenger){
    this.passengers = this.passengers.filter(p => p.passengerId !== passenger.passengerId);
    this.http.delete(`${environment.reservationsApi}/Passenger${this.reservationId},${passenger.passengerId}`);
    console.log('Removed passenger ', passenger.passengerId, 'from reservation')
  }

  getReservation() {
    return {
      flight: this.selectedFlight,
      seats: this.selectedSeats,
      passengers: this.passengers
    };
  }

  finalizeReservation(){
    return this.http.post<FinalizeReservationResponse>(`${environment.reservationsApi}/Reservation/${this.reservationId}/Finalize`, {});
  }

  reset() {
    this.reservationId = '';
    this.selectedFlight = null;
    this.selectedSeats = [];
    this.passengers = [];
  }
}
