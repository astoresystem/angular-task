import { createSelector, createFeatureSelector } from '@ngrx/store';
import {State} from './store.reducer'
//@todo its not counter state, it is the user, misleading name
export const selectCounterState = createFeatureSelector<State>('user');

export const selectCurrentUser = createSelector(
  selectCounterState,
  (state) => state.currentUser
);

export const selectFavoriteUsers = createSelector(
  selectCounterState,
  (state) => state.favoriteUsers
);

