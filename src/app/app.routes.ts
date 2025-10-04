import { Routes } from '@angular/router';
import path from 'node:path';
import { Card } from './components/card/card';
import { ColoredDiv } from './components/colored-div/colored-div';
import { TTC } from './components/ttc/ttc';

export const routes: Routes = [
  { path: 'card', component: Card },
  { path: '', component: ColoredDiv },
  { path: 'ttc', component: TTC },
];
