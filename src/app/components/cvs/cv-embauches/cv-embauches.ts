import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../services/embauche.service';
import { Cv } from '../../../models/cv.model';
import { ItemCv } from '../item-cv/item-cv';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cv-embauches',
  imports: [ItemCv],
  templateUrl: './cv-embauches.html',
  styleUrl: './cv-embauches.css',
})
export class CvEmbauches {
  private toastrService = inject(ToastrService);
  embaucheService = inject(EmbaucheService);
  embauchees: Cv[] = this.embaucheService.getEmbauches();
  undoEmbauche(cv: Cv) {
    if (this.embaucheService.undoEmbauche(cv)) {
      this.toastrService.success(`
            ${cv.firstname} ${cv.name} n'est plus pré sélectionné
            `);
    }
  }
}
