export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isSignature?: boolean;
  isSpecialOffer?: boolean;
  tags?: string[]; // e.g. ["Vegetarian", "Gluten-Free", "Chef's Special", "Spicy"]
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
  date: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code?: string;
  validity: string;
  badge: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: 'food' | 'interior' | 'outdoor' | 'kitchen' | 'customers';
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
}

export interface Reservation {
  id: string;
  name: string;
  mobile: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  specialRequest?: string;
  createdAt: string;
}
