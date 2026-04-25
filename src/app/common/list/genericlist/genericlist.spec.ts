import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Genericlist } from './genericlist';

describe('Genericlist', () => {
  let component: Genericlist;
  let fixture: ComponentFixture<Genericlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Genericlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Genericlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
