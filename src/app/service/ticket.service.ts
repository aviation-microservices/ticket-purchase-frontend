import { Injectable } from '@angular/core';
import {Ticket} from '../model/ticket';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  constructor() { }

  getUserTickets(): Ticket[] {
    return [
      // {
      //   TicketId: 'TCK-12345',
      //   Status: 'Confirmed',
      //   FirstName: 'John',
      //   LastName: 'Doe',
      //   Seat: 12,
      //   FlightId: 'FL123'
      // },
      // {
      //   TicketId: 'TCK-67890',
      //   Status: 'Confirmed',
      //   FirstName: 'Jane',
      //   LastName: 'Doe',
      //   Seat: 7,
      //   FlightId: 'FL456'
      // }
    ];
  }
}
