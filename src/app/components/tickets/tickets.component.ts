import {Component, OnInit} from '@angular/core';
import {TicketService} from '../../service/ticket.service';
import {Ticket} from '../../model/ticket';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css'
})
export class TicketsComponent implements OnInit{
  tickets: Ticket[] = [];

  constructor(private ticketService: TicketService) {
  }

  ngOnInit(){
    this.ticketService.getUserTickets().subscribe({
      next: data => this.tickets = data,
      error: err => console.error(err)
    });
  }
}
