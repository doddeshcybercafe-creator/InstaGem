
import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { type Post } from '../../models/post.model';

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostComponent {
  post = input.required<Post>();
  like = output<void>();

  showHeartAnimation = signal(false);
  
  onDoubleClickLike() {
    if (!this.post().likedByUser) {
      this.like.emit();
    }
    this.showHeartAnimation.set(true);
    setTimeout(() => this.showHeartAnimation.set(false), 800);
  }

  onLikeClick() {
    this.like.emit();
  }
}
