
export interface Post {
  id: number;
  user: {
    name: string;
    avatarUrl: string;
  };
  imageUrl: string;
  caption: string;
  likes: number;
  likedByUser: boolean;
}
