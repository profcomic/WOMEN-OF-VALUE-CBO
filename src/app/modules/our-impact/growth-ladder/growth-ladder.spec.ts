import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrowthLadder } from './our-impact/growth-ladder';

describe('Ladder', () => {
  let component: GrowthLadder;
  let fixture: ComponentFixture<GrowthLadder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrowthLadder],
    }).compileComponents();

    fixture = TestBed.createComponent(GrowthLadder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
