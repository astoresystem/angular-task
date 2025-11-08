import { Component, Input, OnDestroy, OnInit, signal } from '@angular/core'
import { WebsocketService, WsMsg } from '../services/websocket.service'
import { Router } from '@angular/router'
import { Subscription, tap } from 'rxjs'
import { Store } from '@ngrx/store'
import { addUserToFavorite, removeUserFromFavorite, setCurrentUser } from 'app/user/user-store/user-store.actions'
import { selectCurrentUser, selectFavoriteUsers } from 'app/user/user-store/user-store.selectors'
import { CommonModule } from '@angular/common'
import { UserService } from './user.service';
import { UserModel } from './user.model';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-user',
  templateUrl: 'user.component.html',
  styleUrls: ['user.component.scss'],
  imports: [
    CommonModule,
    TranslatePipe
  ],
  standalone: true
})
export class UserComponent implements OnInit, OnDestroy {
  user: UserModel = {} as UserModel
  @Input() id!: UserModel['id']
  isFavorite = signal<boolean>(false)


  favoriteUsers$ = this.store.select(selectFavoriteUsers).pipe(
    tap(favoriteUsers => this.isFavorite.set(this.isUserFavorite(favoriteUsers)))
  )
  private subs: Subscription[] = [];
  constructor(
    public webSocketService: WebsocketService,
    public router: Router,
    public store: Store,
    private userService: UserService
  ) {

  }

  ngOnInit() {
    this.subs.push(this.store.select(selectCurrentUser).subscribe(user => {
      if (user) {
        this.user = user;
      } else if (this.id) {
        this.userService.getUser(this.id).subscribe(user => {
          this.store.dispatch(setCurrentUser({user}))
        })
      }
    }));

    this.subs.push(this.webSocketService.subject.subscribe(msg => {
      if (msg.type === 'SynchronizeUserFinished') {
        const { user } = msg.payload;
        this.store.dispatch(setCurrentUser({user}))

      }

      if (msg.type === 'SynchronizeUserFailed') {
        console.error('Failed to load user: ', msg.payload)
      }
    }))

  }

  isUserFavorite(favoriteUsers: number[]) {
    return favoriteUsers.indexOf(this.user.id) > -1
  }

  goBack() {
    this.router.navigate([''])
  }

  synchronizeUser() {
    console.log('starting synchronization')
    const message: WsMsg = {
      type: 'SynchronizeUser',
      payload: this.user.id
    }
    this.webSocketService.sendMessage(message)
  }

  removeFromFavorites() {
    this.store.dispatch(removeUserFromFavorite({ user: this.user }))
  }

  addToFavorites(){
    this.store.dispatch(addUserToFavorite({user: this.user}))

  }
  ngOnDestroy() {
    this.subs.forEach(sub => {
      sub?.unsubscribe();
    })
  }
}
