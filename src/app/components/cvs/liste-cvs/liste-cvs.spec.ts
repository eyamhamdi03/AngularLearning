import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeCvs } from './liste-cvs';

describe('ListeCvs', () => {
  let component: ListeCvs;
  let fixture: ComponentFixture<ListeCvs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeCvs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeCvs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
