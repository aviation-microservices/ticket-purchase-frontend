import { Component } from '@angular/core';
import {ReservationService} from '../../service/reservation.service';
import {FormsModule} from '@angular/forms';
import {Passenger} from '../../model/passenger';

@Component({
  selector: 'app-passenger-form',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './passenger-form.component.html',
  styleUrl: './passenger-form.component.css'
})
export class PassengerFormComponent {
  firstName: string = '';
  lastName: string = '';
  dateOfBirth: string = ''; //yyyy-mm-dd

  constructor(public reservationService: ReservationService) {
  }

  calculateAge(dob: string): number {
    const birthDate = new Date(dob);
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

  addPassenger(){
    if (this.firstName && this.lastName && this.dateOfBirth) {
      this.reservationService.addPassenger({ firstName: this.firstName, lastName: this.lastName, dateOfBirth: this.dateOfBirth });
      this.firstName = '';
      this.lastName = '';
      this.dateOfBirth = '';
    }
  }

  removePassenger(passenger: Passenger){
    this.reservationService.removePassenger(passenger);
  }
}
