import {Injectable, NgZone} from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment.development';
import {TopPopularityData} from '../model/top-popularity-data';

@Injectable({
  providedIn: 'root'
})
export class TopPopularityService {

  constructor(private zone: NgZone) { }

  getTopPopularityStream(range: number = 5): Observable<any> {
    const url = `${environment.flightsApi}/flight/streams/TopPopularity?range=${range}`;
    const eventSource = new EventSource(url);

    return new Observable(subscriber => {
      eventSource.onmessage = event => {
        this.zone.run(() => {
          const data = JSON.parse(event.data);
          subscriber.next(data);
        });
      };

      eventSource.onerror = error => {
        this.zone.run(() => subscriber.error(error));
      };

      return () => {
        eventSource.close();
        console.log('TopPopularity EventSource closed');
      };
    });
  }
}
