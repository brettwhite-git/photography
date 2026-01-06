
export interface Project {
  id: string;
  number: string;
  title: string;
  year: string;
  category: string;
  imageUrl: string;
  images: string[]; // Added for the scrollable album view
  description: string;
}

export type Page = 'home' | 'contact';
