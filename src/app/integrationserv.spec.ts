import { TestBed } from '@angular/core/testing';

import { Integrationserv } from './integrationserv';

describe('Integrationserv', () => {
  let service: Integrationserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Integrationserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
