import { Routes } from '@angular/router';
import {List} from './list/list';
import {NotFound} from './not-found/not-found';
import {Details} from './details/details';
import {AddPerson} from './add-person/add-person';

export const routes: Routes = [
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: 'list', component: List },
  { path: 'details/:id', component: Details },
  { path: 'add', component: AddPerson },
  { path: '**', component: NotFound },

];
