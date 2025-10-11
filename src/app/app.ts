import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ColoredDiv } from './components/colored-div/colored-div';
import { Pere } from './communication/pere/pere';
import { Fils } from './communication/fils/fils';
import { IsEven } from './components/fils-parent/is-even/is-even';
import { NumberInput } from './components/fils-parent/number-input/number-input';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Pere],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('project');
}
