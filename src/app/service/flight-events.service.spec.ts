import { TestBed } from '@angular/core/testing';

import { FlightEventsService } from './flight-events.service';

describe('FlightEventsService', () => {
  let service: FlightEventsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlightEventsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
