export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  imageUrl?: string;
  tags: string[];
}

export interface Book {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  link: string;
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
}

export enum ViewMode {
  HOME = 'HOME',
  BLOG = 'BLOG',
  WISDOM = 'WISDOM',
  RECIPE = 'RECIPE',
  ARTICLE = 'ARTICLE',
  EDITOR = 'EDITOR',
  BOOKS = 'BOOKS'
}