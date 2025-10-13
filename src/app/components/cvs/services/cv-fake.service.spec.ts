import { TestBed } from '@angular/core/testing';

import { CvFakeService } from './cv-fake.service';

describe('CvFakeService', () => {
  let service: CvFakeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CvFakeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
