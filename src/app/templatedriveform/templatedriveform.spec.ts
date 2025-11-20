import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Templatedriveform } from './templatedriveform';

describe('Templatedriveform', () => {
  let component: Templatedriveform;
  let fixture: ComponentFixture<Templatedriveform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Templatedriveform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Templatedriveform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
