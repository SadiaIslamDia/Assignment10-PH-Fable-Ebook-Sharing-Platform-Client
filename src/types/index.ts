export type UserRole = 'user' | 'writer' | 'admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  isVerifiedWriter?: boolean;
  provider?: 'credentials' | 'google';
  bookmarks?: string[];
  wishlist?: string[];
  createdAt?: string;
}

export interface Ebook {
  _id: string;
  title: string;
  description?: string;
  price: number;
  genre: string;
  coverImage: string;
  writer: {
    _id: string;
    name: string;
    avatar?: string;
    bio?: string;
    email?: string;
    isVerifiedWriter?: boolean;
  };
  status: 'published' | 'unpublished';
  availability: 'available' | 'sold';
  isFeatured?: boolean;
  salesCount?: number;
  createdAt: string;
}

export interface TopWriter {
  _id: string;
  name: string;
  avatar?: string;
  bio?: string;
  totalSales: number;
  bookCount: number;
}

export interface Purchase {
  _id: string;
  ebook: {
    _id: string;
    title: string;
    coverImage: string;
    price: number;
    genre: string;
    availability: string;
  };
  buyer?: {
    _id: string;
    name: string;
    email: string;
  };
  writer?: {
    _id: string;
    name: string;
    email: string;
  };
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
}

export interface Transaction {
  _id: string;
  transactionId: string;
  type: 'purchase' | 'publishing_fee';
  user?: {
    _id: string;
    name: string;
    email: string;
  };
  userEmail: string;
  ebook?: {
    _id: string;
    title: string;
  } | null;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
}

export interface AdminStats {
  totalUsers: number;
  totalWriters: number;
  totalEbooksSold: number;
  totalRevenue: number;
  ebooksByGenre: { name: string; value: number }[];
  monthlySales: { month: string; revenue: number; sales: number }[];
}

export const EBOOK_GENRES = [
  'Fiction',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Fantasy',
  'Horror',
  'Thriller',
  'Non-Fiction',
  'Biography',
  'Poetry',
] as const;
