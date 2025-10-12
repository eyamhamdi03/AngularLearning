import { Component, input, output } from '@angular/core';
import { Cv } from '../../../models/cv.model';
import { IMAGE_PATH } from '../cvs.config';

@Component({
  selector: 'app-item-cv',
  imports: [],
  templateUrl: './item-cv.html',
  styleUrl: './item-cv.css',
})
export class ItemCv {
  cv = input.required<Cv>();
  selectedCv = output<Cv>();
  selectCv() {
    this.selectedCv.emit(this.cv());
  }
  imagePath = IMAGE_PATH;
}
