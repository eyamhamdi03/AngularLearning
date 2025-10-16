import { Routes } from '@angular/router';
import { Card } from './components/card/card';
import { TTC } from './components/ttc/ttc';
import { Pere } from './communication/pere/pere';
import { Home } from './components/home/home';
import { Cv } from './components/cvs/cv/cv';
import { MiniWord } from './components/mini-word/mini-word';
import { ColoredDiv } from './components/colored-div/colored-div';
import { ArcEnCiel } from './components/arc-en-ciel/arc-en-ciel';
import { Todo } from './components/todo/todo';
import { CurrencySelector } from './components/currency-selector/currency-selector';
import { Login } from './components/auth/login/login';
import { AddUser } from './components/cvs/add-user/add-user';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cvs', component: Cv },
  { path: 'mini-word', component: MiniWord },
  { path: 'card', component: Card },
  { path: 'add-user', component: AddUser },
  { path: 'ttc', component: TTC },
  { path: 'pere', component: Pere },
  { path: 'color', component: ColoredDiv },
  { path: 'arc', component: ArcEnCiel },
  { path: 'todo', component: Todo },
  { path: 'currency', component: CurrencySelector },
  { path: 'auth', component: Login },
];
