import { Component, inject } from '@angular/core';
import { Cv as cvModel } from '../../../models/cv.model';
import { ListeCvs } from '../liste-cvs/liste-cvs';
import { DetailsCv } from '../details-cv/details-cv';
import { CvService } from '../services/cv.service';
import { CvEmbauches } from '../cv-embauches/cv-embauches';
@Component({
  selector: 'app-cv',
  imports: [DetailsCv, ListeCvs, CvEmbauches],
  templateUrl: './cv.html',
  styleUrl: './cv.css',
})
export class Cv {
  private CvService = inject(CvService);
  selectedCv: cvModel | null = null;
  cvs: cvModel[] = [];
  constructor() {
    this.cvs = this.CvService.getCvs();
  }
}
