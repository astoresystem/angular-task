import { createReducer, on } from '@ngrx/store';
import {addUserToFavorite, removeUserFromFavorite, setCurrentUser} from './user-store.actions'
import { UserModel } from '../user.model';

export interface UserState {
  userAmount: number
  currentUser: UserModel | null
  favoriteUsers: number[]
}

export const initialState: UserState = {
  userAmount: 0,
  currentUser: null,
  favoriteUsers: [],
};

export const userReducer = createReducer(
  initialState,
  on(setCurrentUser, (state, { user }) => ({
    ...state,
    currentUser: user,
  })),
  on(addUserToFavorite, (state, { user }) => ({
    ...state,
    favoriteUsers: [...state.favoriteUsers, user.id]
  })),
  on(removeUserFromFavorite, (state, { user }) => ({
    ...state,
    favoriteUsers: state.favoriteUsers.filter((id) => id !== user.id)
  }))
);
