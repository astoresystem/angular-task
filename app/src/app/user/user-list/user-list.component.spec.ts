import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { UserListComponent } from './user-list.component';
import { UserService } from '../user.service';
import { initialState } from '../user-store/user-store.reducer';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideMockStore } from '@ngrx/store/testing';
import { UserModel } from '../user.model';
import { ReactiveFormsModule } from '@angular/forms';


describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;

  const MOCK_USERS: UserModel[] = Array.from({ length: 1 }).map((_, idx) => ({
    id: idx + 1,
    name: `User${idx + 1}`,
    role: idx % 2 === 0 ? 'Admin' : 'User',
    email: `user${idx + 1}@example.com`,
    protectedProjects: Math.floor(Math.random() * 50)
  }));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        UserListComponent,
        ReactiveFormsModule,
      ],
      providers: [
        UserService,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideMockStore({ initialState })
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('params$', () => {

    it('should getUsers', fakeAsync(() => {
      const app = fixture.debugElement.componentInstance;
      const userService = TestBed.inject(UserService);
      const spy = jest.spyOn(userService, 'getUsers')

      app.filterControls.filter.setValue('something');

      tick(500);
      fixture.detectChanges();
      expect(spy).toHaveBeenCalledTimes(0);

      tick(500);
      fixture.detectChanges();
      expect(spy).toHaveBeenCalledTimes(1);

    }));
  });
});
