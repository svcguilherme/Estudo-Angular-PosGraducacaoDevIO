import { Routes } from '@angular/router';
import { Home } from './navegacao/home/home';
import { Produtos } from './modulos/produtos/produtos';
import { Sobre } from './modulos/sobre/sobre';
import { Contato } from './modulos/contato/contato';

export const routes: Routes = [
  { path : '', redirectTo: '/home', pathMatch: 'full'},
  { path: 'home', component: Home },
  { path: 'produtos', component: Produtos },
  { path: 'sobre', component: Sobre },
  { path: 'contato', component: Contato },
];
