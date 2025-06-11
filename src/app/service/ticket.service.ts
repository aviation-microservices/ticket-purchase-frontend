import { Injectable } from '@angular/core';
import {Ticket} from '../model/ticket';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.development';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  constructor(private http: HttpClient) { }

  getUserTickets(): Observable<Ticket[]> {
    const userId = localStorage.getItem('userId');
    return this.http.get<Ticket[]>(`${environment.ticketsApi}/ticket/${userId}`);
  }
}
