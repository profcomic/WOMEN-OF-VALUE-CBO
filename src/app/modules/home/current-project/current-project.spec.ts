import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrentProject } from './current-project';

describe('CurrentProject', () => {
  let component: CurrentProject;
  let fixture: ComponentFixture<CurrentProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrentProject],
    }).compileComponents();

    fixture = TestBed.createComponent(CurrentProject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
