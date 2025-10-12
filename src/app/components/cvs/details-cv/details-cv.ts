import { Component, input } from '@angular/core';
import { Cv as cvModel } from '../../../models/cv.model';
import { IMAGE_PATH } from '../cvs.config';

@Component({
  selector: 'app-details-cv',
  imports: [],
  templateUrl: './details-cv.html',
  styleUrl: './details-cv.css',
})
export class DetailsCv {
  cv = input.required<cvModel>();
  imagePath = IMAGE_PATH;
}
