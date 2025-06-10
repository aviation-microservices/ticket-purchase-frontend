import { TestBed } from '@angular/core/testing';

import { TopPopularityService } from './top-popularity.service';

describe('TopPopularityService', () => {
  let service: TopPopularityService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TopPopularityService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
