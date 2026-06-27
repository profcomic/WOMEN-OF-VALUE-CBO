import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutWov } from './about-wov';

describe('AboutWov', () => {
  let component: AboutWov;
  let fixture: ComponentFixture<AboutWov>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutWov],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutWov);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
