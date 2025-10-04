import { Component, computed, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ttc',
  imports: [FormsModule],
  templateUrl: './ttc.html',
  styleUrl: './ttc.css',
})
export class TTC {
  nbPieces: WritableSignal<number> = signal(1);
  prixHT: WritableSignal<number> = signal(0);
  TVA: WritableSignal<number> = signal(18);
  discount = computed(() => {
    const q = this.nbPieces();
    if (q >= 10 && q <= 15) return 0.2;
    if (q > 15) return 0.3;
    return 0;
  });
  discountValue = computed(() => {
    return this.prixHT() * this.nbPieces() * this.discount();
  });
  prixUnitaireTTC = computed(() => {
    return this.prixHT() * (1 + this.TVA() / 100);
  });
  totalTTC = computed(() => {
    return this.prixUnitaireTTC() * this.nbPieces();
  });
  totalFinal = computed(() => {
    return this.totalTTC() - this.discountValue();
  });
}
