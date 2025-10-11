import { Component, signal, WritableSignal } from '@angular/core';
import { Fils } from '../fils/fils';
import { sign } from 'node:crypto';

@Component({
  selector: 'app-pere',
  imports: [Fils],
  templateUrl: './pere.html',
  styleUrls: ['./pere.css'],
})
export class Pere {
  couleur = signal('red');
  couleurInitiale: string = this.couleur();
  handleRequest(message: string) {
    console.log('Message reçu du fils:', message);
  }
  demandeCouleurFils = signal(false);

  handleReceptionCouleur(couleurFils: string) {
    this.couleur.set(couleurFils);
  }

  demanderCouleurDuFils() {
    this.demandeCouleurFils.set(true);
  }

  Reset() {
    this.couleur.set(this.couleurInitiale);
  }
}
