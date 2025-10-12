import { Component } from '@angular/core';
import { Cv as cvModel } from '../../../models/cv.model';
import { ListeCvs } from '../liste-cvs/liste-cvs';
import { DetailsCv } from '../details-cv/details-cv';
@Component({
  selector: 'app-cv',
  imports: [DetailsCv, ListeCvs],
  templateUrl: './cv.html',
  styleUrl: './cv.css',
})
export class Cv {
  selectedCv: cvModel | null = null;
  cvs: cvModel[] = [
    {
      id: 1,
      name: 'Mhamdi',
      firstname: 'Youssef',
      age: 30,
      path: 'profile.png',
      cin: '123456789',
      job: 'developer',
    },
    {
      id: 2,
      name: 'Doe',
      firstname: 'John',
      age: 25,
      path: 'profile2.png',
      cin: '111111111',
      job: 'teacher',
    },
    {
      id: 3,
      name: 'Doe',
      firstname: 'John',
      age: 25,
      path: '',
      cin: '111111111',
      job: 'teacher',
    },
  ];
}
