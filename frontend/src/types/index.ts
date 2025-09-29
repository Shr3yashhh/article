export interface User {
  id: number;
  name: string;
}

export interface Comment {
  id: number;
  body: string;
  author: User;
  createdAt: string;
}

export interface TagPivot {
  article_id: number;
  tag_id: number;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string | null;
  pivot: TagPivot;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Article {
  id: number;
  user_id: number;
  title: string;
  body: string;
  cover_image_path: string;
  cover_image_url: string;
  created_at: string;
  updated_at: string;
  tags: Tag[];
  author: User;
  like_count: number;
  comment_count: number;
  my_like: boolean | null;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface Meta {
  current_page: number;
  from: number | null;
  last_page: number;
  links: PaginationLink[];
  path: string;
  per_page: number;
  to: number | null;
  total: number;
}
