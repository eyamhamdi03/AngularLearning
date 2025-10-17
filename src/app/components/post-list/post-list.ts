import { Component, inject } from '@angular/core';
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
}
