import { Injectable, signal, WritableSignal } from '@angular/core';
import { Cv } from '../../../models/cv.model';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  private embauches: Cv[] = [];
  getEmbauches(): Cv[] {
    return this.embauches;
  }
  embaucher(cv: Cv): boolean {
    if (!this.embauches.includes(cv)) {
      this.embauches.push(cv);
      return true;
    } else {
      return false;
    }
  }
  undoEmbauche(cv: Cv): boolean {
    const index = this.embauches.indexOf(cv);
    if (index !== -1) {
      this.embauches.splice(index, 1);
      return true;
    }
    return false;
  }
}
