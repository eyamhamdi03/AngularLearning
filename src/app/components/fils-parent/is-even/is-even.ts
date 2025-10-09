import { Component } from '@angular/core';
import { input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-is-even',
  imports: [FormsModule],
  templateUrl: './is-even.html',
  styleUrl: './is-even.css',
})
export class IsEven {
  numberFils = input<number>(0);

  isEven(): boolean {
    return this.numberFils() % 2 === 0;
  }
}
