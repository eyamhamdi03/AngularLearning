import { Component, input, output } from '@angular/core';
import { Cv } from '../../../models/cv.model';
import { DefaultImagePipe } from '../pipes/default-image-pipe';

@Component({
  selector: 'app-item-cv',
  imports: [DefaultImagePipe],
  templateUrl: './item-cv.html',
  styleUrl: './item-cv.css',
})
export class ItemCv {
  cv = input.required<Cv>();
  selectedCv = output<Cv>();
  selectCv() {
    this.selectedCv.emit(this.cv());
  }
}
