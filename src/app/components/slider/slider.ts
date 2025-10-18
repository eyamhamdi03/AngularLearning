import { AsyncPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { map, Observable, startWith, timer } from 'rxjs';

@Component({
  selector: 'app-slider',
  imports: [AsyncPipe],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {
  @Input() timer = 1500;
  @Input() images: string[] = [
    'assets/images/profile.png',
    'assets/images/profile2.png',
    'assets/images/tim_logo.png',
  ];

  paths$!: Observable<string>;

  ngOnInit() {
    this.paths$ = timer(0, this.timer).pipe(
      map((i) => this.images[i % this.images.length]),
      startWith(this.images[0])
    );
  }
}
