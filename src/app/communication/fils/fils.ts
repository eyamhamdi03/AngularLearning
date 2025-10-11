import { Component, effect, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-fils',
  imports: [],
  templateUrl: './fils.html',
  styleUrls: ['./fils.css'],
})
export class Fils {
  couleurPere = input.required<string>();
  demanderCouleurDuPere = output<string>();
  // TODO : Changer la logique ici
  demandeCouleurFils = input<boolean>(false);
  envoyerCouleurAuPere = output<string>();

  couleurFils = signal('blue');
  couleurInitiale: string = this.couleurFils();
  syncCouleur() {
    this.demanderCouleurDuPere.emit('a3tini couleur');
    this.couleurFils.set(this.couleurPere());
  }
  Reset() {
    this.couleurFils.set(this.couleurInitiale);
  }
  constructor() {
    effect(() => {
      if (this.demandeCouleurFils()) {
        this.envoyerCouleurAuPere.emit(this.couleurFils());
      }
    });
  }
}
