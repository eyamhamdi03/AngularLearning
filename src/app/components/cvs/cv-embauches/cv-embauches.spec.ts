import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvEmbauches } from './cv-embauches';

describe('CvEmbauches', () => {
  let component: CvEmbauches;
  let fixture: ComponentFixture<CvEmbauches>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvEmbauches]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvEmbauches);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
