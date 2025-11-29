export interface Product {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  compareAtPrice?: number;
  thumbnailUrl: string;
  gallery?: string[]; // URLs for additional images
  category: string;
  purchaseLink: string;
  isActive: boolean;
  features: string[]; // Array of strings for bullet points
  previewType?: 'image' | 'video' | 'demo';
  previewUrl?: string; // Optional demo link or video
}

export type ProductInput = Omit<Product, 'id'>;

export interface User {
  username: string;
  isAuthenticated: boolean;
}