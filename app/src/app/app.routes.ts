import { Routes } from '@angular/router';
import {UserComponent} from './user/user.component'
import {UserListComponent} from './user-list/user-list.component'
//@todo make better routing with meaningful paths and fallback for 404 or homepage
export const routes: Routes = [
  {
    path: '',
    component: UserListComponent,
  },
  {
    path: ':id',
    component: UserComponent,
  }
];
