import { Directive, HostBinding, HostListener, Input, signal, WritableSignal } from '@angular/core';
import { COLORS } from '../config/app-constants';

@Directive({
  selector: '[appBorder]',
  host: {
    '[style.color]': 'this.color()',
    '[style.borderColor]': 'this.borderColor()',
    '(keyup)': 'this.onKeyUp()',
  },
})
export class Border {
  @Input() colors: string[] = COLORS;

  color: WritableSignal<string> = signal('black');
  borderColor: WritableSignal<string> = signal('black');
  constructor() {}

  private getRandomColor(): string {
    const index = Math.floor(Math.random() * this.colors.length);
    return this.colors[index];
  }

  onKeyUp() {
    this.color.set(this.getRandomColor());
    this.borderColor.set(this.getRandomColor());
  }
}
