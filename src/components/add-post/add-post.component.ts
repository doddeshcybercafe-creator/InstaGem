
import { Component, ChangeDetectionStrategy, output, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService } from '../../services/gemini.service';
import { type Post } from '../../models/post.model';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-post.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddPostComponent {
  private readonly geminiService = inject(GeminiService);

  close = output<void>();
  post = output<Omit<Post, 'id' | 'user' | 'likes' | 'likedByUser'>>();

  imageUrl = signal('https://picsum.photos/id/1062/600/600');
  caption = signal('');
  isGeneratingCaption = signal(false);
  captionError = signal('');

  isValidImageUrl = computed(() => {
    const url = this.imageUrl();
    return url.startsWith('http://') || url.startsWith('https://');
  });

  async generateCaption(): Promise<void> {
    if (!this.isValidImageUrl()) return;

    this.isGeneratingCaption.set(true);
    this.captionError.set('');
    this.caption.set('');

    try {
      const generatedCaption = await this.geminiService.generateCaptionFromImage(this.imageUrl());
      this.caption.set(generatedCaption);
    } catch(e: any) {
        this.captionError.set(e.message || 'An unknown error occurred.');
    } finally {
        this.isGeneratingCaption.set(false);
    }
  }

  onPost(): void {
    if (this.imageUrl() && this.caption()) {
      this.post.emit({
        imageUrl: this.imageUrl(),
        caption: this.caption(),
      });
    }
  }

  onUrlChange(event: Event): void {
    this.imageUrl.set((event.target as HTMLInputElement).value);
    this.caption.set(''); // Clear caption when URL changes
    this.captionError.set('');
  }
  
  onCaptionChange(event: Event): void {
      this.caption.set((event.target as HTMLTextAreaElement).value);
  }
}
