import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsCv } from './details-cv';

describe('DetailsCv', () => {
  let component: DetailsCv;
  let fixture: ComponentFixture<DetailsCv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsCv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsCv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
