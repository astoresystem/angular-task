import { Routes } from '@angular/router';

import { UserListComponent } from './user/user-list/user-list.component'
import { UserComponent } from './user/user.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'users',
  },
  {
    path: 'users',
    component: UserListComponent,
  },
  {
    path: 'user/:id',
    component: UserComponent,
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
