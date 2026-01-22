import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgoForm } from './ngo-form';

describe('NgoForm', () => {
  let component: NgoForm;
  let fixture: ComponentFixture<NgoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgoForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
