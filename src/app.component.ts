
import { Component, ChangeDetectionStrategy, signal, effect, inject } from '@angular/core';
import { PostComponent } from './components/post/post.component';
import { AddPostComponent } from './components/add-post/add-post.component';
import { PostService } from './services/post.service';
import { type Post } from './models/post.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, PostComponent, AddPostComponent],
})
export class AppComponent {
  private readonly postService = inject(PostService);
  
  posts = this.postService.posts;
  showAddPostModal = signal(false);

  constructor() {
    // Effect to handle body scroll when modal is open/closed
    effect(() => {
      if (this.showAddPostModal()) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    });
  }

  handleLike(postId: number): void {
    this.postService.toggleLike(postId);
  }

  handlePostAdded(post: Omit<Post, 'id' | 'user' | 'likes' | 'likedByUser'>): void {
    this.postService.addPost(post);
    this.showAddPostModal.set(false);
  }
}
