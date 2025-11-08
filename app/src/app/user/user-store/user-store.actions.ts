import { createAction, props } from '@ngrx/store'
import { UserModel } from '../user.model';


export const setCurrentUser = createAction('[User] Set current user', props<{ user: UserModel }>());
export const addUserToFavorite = createAction('[User] Add user to favorites', props<{ user: UserModel }>());
export const removeUserFromFavorite = createAction('[User] Remove user from favorites', props<{ user: UserModel }>());
