import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyWov } from './why-wov';

describe('WhyWov', () => {
  let component: WhyWov;
  let fixture: ComponentFixture<WhyWov>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyWov],
    }).compileComponents();

    fixture = TestBed.createComponent(WhyWov);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
