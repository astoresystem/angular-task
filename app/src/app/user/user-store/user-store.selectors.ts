import { createSelector, createFeatureSelector } from '@ngrx/store';
import { UserState } from './user-store.reducer'

export const selectUserState = createFeatureSelector<UserState>('user');

export const selectCurrentUser = createSelector(
  selectUserState,
  (state) => state.currentUser
);

export const selectFavoriteUsers = createSelector(
  selectUserState,
  (state) => state.favoriteUsers
);

