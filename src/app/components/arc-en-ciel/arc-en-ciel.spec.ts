import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArcEnCiel } from './arc-en-ciel';

describe('ArcEnCiel', () => {
  let component: ArcEnCiel;
  let fixture: ComponentFixture<ArcEnCiel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArcEnCiel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArcEnCiel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
