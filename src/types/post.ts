export interface PostType {
  id: number;
  content: string;
  imageUrl: string;
  visibility: string;
  createdAt: string;

  author: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };

  likes: {
    id: number;
    user: any;
  }[];

  comments: any[];
}
