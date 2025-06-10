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
  @Input() flight?: Flight;
  private sub: Subscription | undefined;
  private lastUpdate: any;
  isDeleted: boolean = false;

  constructor(
    private reservationService: ReservationService,
    private flightEventsService: FlightEventsService,
    private router: Router) {
  }

  ngOnChanges() {
    if (this.flight?.id && !this.sub) {
      console.log('Started SSE stream');
      this.sub = this.flightEventsService.listenToFlightUpdates(this.flight.id)
        .subscribe(data => {
          if(data && data.Passengers !== undefined) {
            if (data.IsDeleted) {
              this.isDeleted = true;
              return;
            }

            this.lastUpdate = data;
            this.flight!.passengers = data.Passengers;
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

  protected readonly Math = Math;
}
