import { Component, signal, WritableSignal } from '@angular/core';
import { FONTS } from '../components.config';
import { FormsModule } from '@angular/forms';
import { sign } from 'crypto';

@Component({
  selector: 'app-mini-word',
  imports: [FormsModule],
  templateUrl: './mini-word.html',
  styleUrl: './mini-word.css',
})
export class MiniWord {
  color: WritableSignal<string> = signal('black');
  fontSize: WritableSignal<number> = signal(14);
  fontFamily: WritableSignal<string> = signal('Arial');
  fonts = FONTS;
  text: WritableSignal<string> = signal('');
}
