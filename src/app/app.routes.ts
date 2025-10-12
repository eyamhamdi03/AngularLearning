import { Routes } from '@angular/router';
import { Card } from './components/card/card';
import { TTC } from './components/ttc/ttc';
import { Pere } from './communication/pere/pere';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'card', component: Card },
  { path: 'ttc', component: TTC },
  { path: 'pere', component: Pere },
];
