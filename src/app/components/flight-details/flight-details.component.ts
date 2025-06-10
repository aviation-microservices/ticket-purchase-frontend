import {Component, Input, OnChanges, OnDestroy, OnInit} from '@angular/core';
import {Flight} from '../../model/flight';
import {DatePipe} from '@angular/common';
import {Router} from '@angular/router';
import {ReservationService} from '../../service/reservation.service';
import {FlightEventsService} from '../../service/flight-events.service';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.css'
})
export class FlightDetailsComponent implements OnChanges, OnDestroy {
  protected readonly Math = Math;
  @Input() flight?: Flight;
  private sub: Subscription | undefined;
  private lastUpdate: any;
  isDeleted: boolean = false;
  ticketPurchased: boolean = false;

  constructor(
    private reservationService: ReservationService,
    private flightEventsService: FlightEventsService,
    private router: Router) {
  }

  ngOnChanges() {
    this.isDeleted = false;
    this.ticketPurchased = false;
    if (this.flight?.id && !this.sub) {
      console.log('Started SSE stream');
      this.sub = this.flightEventsService.listenToFlightUpdates(this.flight.id)
        .subscribe(data => {
          if(data) {
            this.lastUpdate = data;

            if (data.IsDeleted !== undefined && data.IsDeleted === true) {
              console.log('Test');
              this.isDeleted = true;
              return;
            }
            if(data.AdultPrice){
              this.flight!.adultPrice = data.AdultPrice;
            }
            if(data.Airplane){
              this.flight!.airplaneId = data.Airplane;
            }
            if(data.ArrivalAirport){
              this.flight!.arrivalAirport = data.ArrivalAirport;
            }
            if(data.ArrivalDate){
              this.flight!.arrivalDate = data.ArrivalDate;
            }
            if(data.DepartureAirport){
              this.flight!.departureAirport = data.DepartureAirport;
            }
            if(data.DepartureDate){
              this.flight!.departureDate = data.DepartureDate;
            }
            if(data.Passengers !== undefined) {
              if (this.flight!.passengers < data.Passengers) {
                this.ticketPurchased = true;
              }
              this.flight!.passengers = data.Passengers;
            }
            console.log('Flight update:', data);
          }
        });
    }
  }

  goToReservation(flight: any){
    console.log(flight);
    this.reservationService.startReservation(this.flight);
    this.router.navigate(['/reservation']);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
