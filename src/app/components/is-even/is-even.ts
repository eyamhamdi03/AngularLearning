import { Component, computed, effect, signal, Signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-is-even',
  imports: [FormsModule],
  templateUrl: './is-even.html',
  styleUrl: './is-even.css',
})
export class IsEven {
  number: Signal<number> = signal(0);
  isEven = computed(() => this.number() % 2 === 0);

  constructor() {
    effect(() => {
      console.log(`Number: ${this.number()} | Even: ${this.isEven()}`);
    });
  }
}
