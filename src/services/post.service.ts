
import { Injectable, signal } from '@angular/core';
import { type Post } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private _posts = signal<Post[]>([
    {
      id: 1,
      user: { name: 'alex_codes', avatarUrl: 'https://picsum.photos/id/1025/50/50' },
      imageUrl: 'https://picsum.photos/id/1015/600/600',
      caption: 'Enjoying the serene beauty of the mountains. Nature is the best artist! 🏔️ #mountains #nature #travel',
      likes: 128,
      likedByUser: false,
    },
    {
      id: 2,
      user: { name: 'sara_designs', avatarUrl: 'https://picsum.photos/id/1027/50/50' },
      imageUrl: 'https://picsum.photos/id/1028/600/600',
      caption: 'Morning coffee and a good book. The perfect start to my day. ☕️📖 #coffee #reading #morningvibes',
      likes: 256,
      likedByUser: true,
    },
    {
      id: 3,
      user: { name: 'chris_baker', avatarUrl: 'https://picsum.photos/id/1011/50/50' },
      imageUrl: 'https://picsum.photos/id/1040/600/600',
      caption: 'Exploring the city streets and finding hidden gems. Every corner tells a story. #citylife #urban #explore',
      likes: 98,
      likedByUser: false,
    },
  ]);
  
  public readonly posts = this._posts.asReadonly();

  addPost(newPostData: Omit<Post, 'id' | 'user' | 'likes' | 'likedByUser'>) {
    const newPost: Post = {
      id: Date.now(),
      user: { name: 'you_dev', avatarUrl: 'https://picsum.photos/id/237/50/50' },
      likes: 0,
      likedByUser: false,
      ...newPostData,
    };
    this._posts.update(posts => [newPost, ...posts]);
  }

  toggleLike(postId: number) {
    this._posts.update(posts => 
      posts.map(post => {
        if (post.id === postId) {
          const likedByUser = !post.likedByUser;
          const likes = likedByUser ? post.likes + 1 : post.likes - 1;
          return { ...post, likedByUser, likes };
        }
        return post;
      })
    );
  }
}
