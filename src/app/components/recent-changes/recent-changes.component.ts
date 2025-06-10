import {Component, OnDestroy, OnInit} from '@angular/core';
import {FlightEventsService} from '../../service/flight-events.service';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-recent-changes',
  standalone: true,
  imports: [],
  templateUrl: './recent-changes.component.html',
  styleUrl: './recent-changes.component.css'
})
export class RecentChangesComponent implements OnInit, OnDestroy{
  changes: { StreamId: string; Type: string }[] = [];
  private sub?: Subscription;

  constructor(private flightEventsService: FlightEventsService) {}

  ngOnInit(): void {
    this.sub = this.flightEventsService.getRecentChanges().subscribe(change => {
      console.log(change);
      this.changes.unshift(change);
      if (this.changes.length > 10) {
        this.changes.pop();
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
