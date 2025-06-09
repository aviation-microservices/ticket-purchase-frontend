import {Injectable, NgZone} from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class FlightEventsService {
  constructor(private zone: NgZone) { }

  getEventSource(url: string): EventSource {
    return new EventSource(url);
  }

  listenToFlightUpdates(flightId: string): Observable<any>{
    const eventSource: EventSource = this.getEventSource(`${environment.flightsApi}/flight/streams/${flightId}`);

    return new Observable(subscriber => {
      eventSource.onerror = error => {
        console.error('EventSource failed:', error);
        this.zone.run(() => subscriber.error(error));
      }

      eventSource.onmessage = (event) => {
        this.zone.run(() => {
          const data = JSON.parse(event.data);
          subscriber.next(data);
        });
      }

      eventSource.close();
    });
  }
}
