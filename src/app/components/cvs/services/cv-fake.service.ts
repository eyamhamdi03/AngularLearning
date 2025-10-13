import { Injectable } from '@angular/core';
import { Cv } from '../../../models/cv.model';

@Injectable({
  providedIn: 'root',
})
export class CvFakeService {
  private fakeCvs: Cv[] = [
    {
      id: 1,
      name: 'Fake1',
      firstname: '1',
      job: 'Développeuse Angular',
      age: 20,
      cin: '123456',
      path: 'profile.png',
    },
    {
      id: 2,
      name: 'Fake2',
      firstname: '2',
      job: 'Développeuse React',
      age: 22,
      cin: '654321',
      path: 'profile.png',
    },
    {
      id: 3,
      name: 'Fake3',
      firstname: '3',
      job: 'Développeuse Vue',
      age: 24,
      cin: '789012',
      path: 'profile.png',
    },
  ];
  getCvs() {
    return this.fakeCvs;
  }
}
