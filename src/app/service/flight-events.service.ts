import {Injectable, NgZone} from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class FlightEventsService {
  constructor(private zone: NgZone) { }

  listenToFlightUpdates(flightId: string): Observable<any>{
    const eventSource: EventSource = new EventSource(`${environment.flightsApi}/flight/streams/${flightId}`);
    console.log('Flight updates EventSource created');
    return new Observable(subscriber => {
      eventSource.onmessage = (event) => {
        this.zone.run(() => {
          try {
            const data = JSON.parse(event.data);
            subscriber.next(data);
          } catch (err) {
            console.error('Failed to parse event data', err);
          }
        });
      };

      eventSource.onerror = (error) => {
        console.error('EventSource failed:', error);
        this.zone.run(() => subscriber.error(error));
        eventSource.close();
      };

      return () => {
        console.log('Closing EventSource');
        eventSource.close()
      };
    });
  }

  listenToCustomerPreferences(): Observable<any> {
    const eventSource: EventSource = new EventSource(`${environment.flightsApi}/flight/streams/toppopularity`);
    console.log('Customer preferences EventSource created');
    return new Observable(subscriber => {
      eventSource.onmessage = (event) => {
        this.zone.run(() => {
          try {
            const data = JSON.parse(event.data);
            subscriber.next(data);
          } catch (err) {
            console.error('Failed to parse event data', err);
          }
        })
      }

      eventSource.onerror = (error) => {
        console.error('EventSource failed:', error);
        this.zone.run(() => subscriber.error(error));
        eventSource.close();
      };

      return () => {
        console.log('Closing EventSource');
        eventSource.close()
      };
    })
  }

  getRecentChanges(): Observable<{ StreamId: string, Type: string }> {
    const url = `${environment.flightsApi}/flight/streams/LastChange`;
    const eventSource = new EventSource(url);

    return new Observable(subscriber => {
      eventSource.onmessage = event => {
        this.zone.run(() => {
          const data = JSON.parse(event.data);
          subscriber.next(data);
        });
      };

      eventSource.onerror = error => {
        console.error('SSE error:', error);
        this.zone.run(() => subscriber.error(error));
      };
    });
  }

}
