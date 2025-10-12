import { Component, input, output } from '@angular/core';
import { ItemCv } from '../item-cv/item-cv';
import { Cv } from '../../../models/cv.model';

@Component({
  selector: 'app-liste-cvs',
  imports: [ItemCv],
  templateUrl: './liste-cvs.html',
  styleUrl: './liste-cvs.css',
})
export class ListeCvs {
  cvs = input.required<Cv[]>();
  selectedOne = output<Cv>();
  selectedCv: Cv | null = null;
  onSelect($event: Cv) {
    this.selectedOne.emit($event);
    this.selectedCv = $event;
  }
}
