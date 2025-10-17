import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_API } from '../config/app-constants';

export interface Post {
  id?: number;
  title: string;
  body?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PostService {
  http = inject(HttpClient);
  getPostsFromApi(): Observable<Post[]> {
    return this.http.get<Post[]>(APP_API);
  }
  addPostToApi(post: Post): Observable<Post> {
    return this.http.post<Post>(APP_API, post);
  }
}
