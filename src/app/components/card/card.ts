import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-card',
  imports: [FormsModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  firstName: WritableSignal<string> = signal('Eya');
  lastName: WritableSignal<string> = signal('Mhamdi');
  job: WritableSignal<string> = signal('Web Developer');
  bio: WritableSignal<string> = signal('Passionate about crafting elegant web solutions.');
  imageUrl: WritableSignal<string> = signal('assets/images/profile.png');
}
