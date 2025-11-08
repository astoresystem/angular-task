import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs'
import { UserModel } from './user.model';

export interface ListResponse {
  results: UserModel[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ListRequestParams {
  filter?: string;
  role?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private apiURL = 'http://localhost:9333/users';

  constructor(private http: HttpClient) { }

  getUsers(params : ListRequestParams): Observable<UserModel[]> {
    return this.http.get<ListResponse>(this.apiURL, { params: {...params } }).pipe(
      map((res) => res.results)
    )
  }

  getUser(id: UserModel['id']) {
    return this.http.get<UserModel>(`${this.apiURL}/${id}`)
  }
}



