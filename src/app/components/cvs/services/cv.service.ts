import { Injectable, signal, WritableSignal } from '@angular/core';
import { Cv } from '../../../models/cv.model';

@Injectable({
  providedIn: 'root',
})
export class CvService {
  private cvs: Cv[] = [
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
  getCvs(): Cv[] {
    return this.cvs;
  }
  addCv(cv: Cv) {
    this.cvs.push(cv);
  }
}
