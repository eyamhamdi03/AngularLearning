import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IsEven } from '../is-even/is-even';

@Component({
  selector: 'app-number-input',
  imports: [FormsModule, IsEven],
  templateUrl: './number-input.html',
  styleUrl: './number-input.css',
})
export class NumberInput {
  numberPere: WritableSignal<number> = signal(0);
}
