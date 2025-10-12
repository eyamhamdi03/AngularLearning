import { Component, input } from '@angular/core';
import { Cv as cvModel } from '../../../models/cv.model';
import { DefaultImagePipe } from '../pipes/default-image-pipe';

@Component({
  selector: 'app-details-cv',
  imports: [DefaultImagePipe],
  templateUrl: './details-cv.html',
  styleUrl: './details-cv.css',
})
export class DetailsCv {
  cv = input.required<cvModel>();
}
