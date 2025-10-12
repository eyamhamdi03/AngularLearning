import { Routes } from '@angular/router';
import { Card } from './components/card/card';
import { TTC } from './components/ttc/ttc';
import { Pere } from './communication/pere/pere';
import { Home } from './components/home/home';
import { Cv } from './components/cvs/cv/cv';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cvs', component: Cv },

  { path: 'card', component: Card },
  { path: 'ttc', component: TTC },
  { path: 'pere', component: Pere },
];
