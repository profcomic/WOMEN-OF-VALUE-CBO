import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurArms } from './our-community/our-arms';

describe('Arms', () => {
  let component: OurArms;
  let fixture: ComponentFixture<OurArms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurArms],
    }).compileComponents();

    fixture = TestBed.createComponent(OurArms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
