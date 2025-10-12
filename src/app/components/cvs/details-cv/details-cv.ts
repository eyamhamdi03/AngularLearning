import { Component, inject, input } from '@angular/core';
import { Cv as cvModel } from '../../../models/cv.model';
import { DefaultImagePipe } from '../pipes/default-image-pipe';
import { EmbaucheService } from '../services/embauche.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-details-cv',
  imports: [DefaultImagePipe],
  templateUrl: './details-cv.html',
  styleUrl: './details-cv.css',
})
export class DetailsCv {
  cv = input.required<cvModel>();

  private embaucheService = inject(EmbaucheService);
  private toastrService = inject(ToastrService);
  embaucher() {
    if (this.cv) {
      if (this.embaucheService.embaucher(this.cv())) {
        this.toastrService.success(`
            ${this.cv().firstname} ${this.cv().name} a été pré sélectionné avec succès
            `);
      } else {
        this.toastrService.warning(`
            ${this.cv().firstname} ${this.cv().name} est déjà pré sélectionné
            `);
      }
    }
  }
}
