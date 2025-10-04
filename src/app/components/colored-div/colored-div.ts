import { Component } from '@angular/core';

@Component({
  selector: 'app-colored-div',
  imports: [],
  templateUrl: './colored-div.html',
  styleUrl: './colored-div.css',
})
export class ColoredDiv {
  initialColor: string = 'red';
  currentColor: string = this.initialColor;
  changeColor(newColor: string) {
    this.currentColor = newColor;
  }
  resetColor() {
    this.currentColor = this.initialColor;
  }
}
