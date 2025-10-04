import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColoredDiv } from './colored-div';

describe('ColoredDiv', () => {
  let component: ColoredDiv;
  let fixture: ComponentFixture<ColoredDiv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColoredDiv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColoredDiv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
