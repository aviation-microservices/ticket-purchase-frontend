import {Component, NgZone, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {FlightEventsService} from '../../service/flight-events.service';
import {TopPopularityData} from '../../model/top-popularity-data';
import {TopPopularityService} from '../../service/top-popularity.service';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-customer-preferences',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './customer-preferences.component.html',
  styleUrl: './customer-preferences.component.css'
})
export class CustomerPreferencesComponent implements OnInit, OnDestroy {
  range = 5;
  loading = false;
  error: string | null = null;
  sub: Subscription | undefined;
  topArrivalAirport: any[] = [];
  topDepartureAirport: any[] = [];
  topWeeks: any[] = [];

  constructor(private topPopularityService: TopPopularityService, private flightEventsService: FlightEventsService, private zone: NgZone) {
  }

  ngOnInit(): void {
    this.loading = true;
    this.error = null;
    this.sub = this.flightEventsService.listenToCustomerPreferences()
      .subscribe(data => {
        this.zone.run(() => {
          this.topArrivalAirport = structuredClone(data.TopArrivalAirport.map((group: any[]) => {
            const airport = group[0]?.ArrivalAirport;
            const avgPopularity = group.reduce((acc, cur) => acc + cur.Popularity, 0) / group.length;
            return {
              airport,
              avgPopularity: Math.round(avgPopularity * 100) / 100,
              count: group.length
            };
          }));

          this.topDepartureAirport = structuredClone(data.TopDepartureAirport.map((group: any[]) => {
            const airport = group[0]?.DepartureAirport;
            const avgPopularity = group.reduce((acc, cur) => acc + cur.Popularity, 0) / group.length;
            return {
              airport,
              avgPopularity: Math.round(avgPopularity * 100) / 100,
              count: group.length
            };
          }));

          this.topWeeks = data?.Week || [];
          console.log(this.topWeeks);
          this.loading = false;

        });
        console.log(data?.TopArrivalAirport);
        console.log(data?.TopDepartureAirport);
      });
  }

  ngOnDestroy() {
    this.disconnectFromStream();
  }

  disconnectFromStream() {
    if (this.sub) {
      this.sub.unsubscribe();
      this.sub = undefined;
    }
  }
}
