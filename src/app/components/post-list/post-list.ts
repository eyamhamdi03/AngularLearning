import { Component, inject, signal, WritableSignal } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Post, PostService } from '../../services/post.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
  providers: [PostService],
})
export class PostList {
  private postService = inject(PostService);
  loading: boolean = false;
  posts: Post[] = [];

  ngOnInit() {
    this.getPosts();
  }
  getPosts() {
    this.loading = true;
    this.postService.getPostsFromApi().subscribe({
      next: (data) => {
        this.posts = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des posts', err);
      },
      complete: () => {
        this.loading = false;
      },
    });
  }
  postTitle: WritableSignal<string> = signal('');
  postBody: WritableSignal<string> = signal('');

  addPost() {
    if (!this.postTitle().trim()) return; // Ignore empty title

    this.loading = true;
    const newPost: Post = {
      title: this.postTitle(),
      body: this.postBody(),
    };

    this.postService.addPostToApi(newPost).subscribe({
      next: (createdPost) => {
        this.posts = [...this.posts, { ...createdPost, id: this.posts.length + 1 }];
        this.postTitle.set('');
        this.postBody.set('');
      },
      error: (err) => console.error('Erreur lors de l’ajout du post', err),
      complete: () => (this.loading = false),
    });
  }
}
