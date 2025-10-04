import { Component, WritableSignal, signal } from '@angular/core';

@Component({
  selector: 'app-colored-div',
  imports: [],
  templateUrl: './colored-div.html',
  styleUrl: './colored-div.css',
})
export class ColoredDiv {
  initialColor: WritableSignal<string> = signal('red');
  currentColor: WritableSignal<string> = signal(this.initialColor());
  changeColor(newColor: string) {
    this.currentColor.set(newColor);
  }
  resetColor() {
    this.currentColor = signal(this.initialColor());
  }
}
