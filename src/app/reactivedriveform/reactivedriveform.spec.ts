import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reactivedriveform } from './reactivedriveform';

describe('Reactivedriveform', () => {
  let component: Reactivedriveform;
  let fixture: ComponentFixture<Reactivedriveform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Reactivedriveform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reactivedriveform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
