import {
  Component,
  OnDestroy,
  OnInit,
  viewChild,
  AfterViewInit,
  signal,
  WritableSignal
} from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { debounceTime, distinctUntilChanged, Subscription, switchMap, tap, } from 'rxjs';

import { ListRequestParams, UserService } from '../user.service';
import { setCurrentUser } from '../user-store/user-store.actions';
import { UserModel } from '../user.model';

import { InArrayPipe } from '../../common/pipes/in-array.pipe';
import { selectFavoriteUsers } from '../user-store/user-store.selectors';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    InArrayPipe
  ],
  standalone: true
})
export class UserListComponent implements OnInit, OnDestroy, AfterViewInit {
  users: MatTableDataSource<UserModel> = new MatTableDataSource();
  filterControls = {
    filter: new FormControl<string>(''),
    role: new FormControl<string>('')
  };
  filterForm: FormGroup = new FormGroup({
    filter: this.filterControls.filter,
    role: this.filterControls.role
  });
  roles: string[] = ['Admin', 'User']
  paginator = viewChild(MatPaginator);
  sort = viewChild(MatSort);
  params: WritableSignal<ListRequestParams> = signal({})
  params$ = toObservable(this.params)

  favoriteUsers$ = this.store.select(selectFavoriteUsers)

  private subs: Subscription[] = [];

  constructor(
    public userService: UserService,
    public router: Router,
    public store: Store,
  ) {
  }

  ngOnInit(): void {
    this.subs.push(this.params$.pipe(
      switchMap((params) => this.userService.getUsers(params)),
      tap((data) => {
        this.users.data = data;
      })
    ).subscribe());

    this.subs.push(this.filterControls.filter.valueChanges.pipe(
      debounceTime(1000),
      distinctUntilChanged(),
    ).subscribe(
      (value) => value ? this.updateParams({filter: value}) : this.removeParam('filter')
    ));

    this.subs.push(this.filterControls.role.valueChanges.subscribe(
      (value) => value ? this.updateParams({role: value}) : this.removeParam('role')
    ));
  }

  updateParams(params: Partial<ListRequestParams>): void {
    this.params.update((current) => ({...current, ...params}));
  }

  removeParam(key: keyof ListRequestParams): void {
    this.params.update((current) => {
      delete current[key];

      return {...current};
    });
  }

  userDetails(user: UserModel) {
    this.store.dispatch(setCurrentUser({user}))
    this.router.navigate(['user', user.id])
  }

  ngAfterViewInit() {
    this.subs.push(
      this.sort()!.sortChange.subscribe(
        (sort: Sort) => this.updateParams({sort: `${sort.direction === 'desc' ? '-' : ''}${sort.active}`})
      ));

    this.users.paginator = this.paginator()!;
  }

  ngOnDestroy() {
    this.subs.forEach(sub => {
      sub?.unsubscribe();
    })
  }
}

