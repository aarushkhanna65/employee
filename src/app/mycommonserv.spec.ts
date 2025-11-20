import { TestBed } from '@angular/core/testing';

import { Mycommonserv } from './mycommonserv';

describe('Mycommonserv', () => {
  let service: Mycommonserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mycommonserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
