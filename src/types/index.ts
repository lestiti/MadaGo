export type ViewMode = 'public' | 'owner';

export type Currency = 'MGA' | 'EUR';

export interface Room {
  id: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite' | 'bungalow' | 'family';
  description: string;
  priceMGA: number;
  capacity: number;
  sizeSqm: number;
  bedType: string;
  amenities: string[];
  images: string[];
  totalUnits: number;
  availableUnits: number;
}

export interface HotelReview {
  id: string;
  hotelId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  date: string;
  comment: string;
  categories: {
    cleanliness: number;
    location: number;
    service: number;
    value: number;
  };
  ownerReply?: {
    date: string;
    comment: string;
  };
}

export interface Hotel {
  id: string;
  name: string;
  tagline: string;
  starRating: number;
  district: 'Amborovy' | 'Bord de Mer' | 'Centre-Ville' | 'Katsepy' | 'Petite Plage' | 'Antsanitia';
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  shortDescription: string;
  mainImage: string;
  gallery: string[];
  amenities: string[];
  featuredSpotDistance: string; // e.g. "5 min de la Petite Plage"
  rooms: Room[];
  ownerId: string;
  contactEmail: string;
  contactPhone: string;
  featured: boolean;
  promoTag?: string;
}

export interface TouristSpot {
  id: string;
  name: string;
  category: 'Nature' | 'Plage' | 'Culture & Histoire' | 'Aventure' | 'Incontournable';
  description: string;
  image: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  distanceFromCenter: string;
  bestTimeToVisit: string;
  tips: string;
}

export type PaymentMethod = 'mvola' | 'orange_money' | 'airtel_money' | 'card';

export interface Booking {
  id: string;
  reference: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  nights: number;
  guestsCount: number;
  totalPriceMGA: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending' | 'cancelled';
  bookingStatus: 'confirmed' | 'checked_in' | 'cancelled';
  createdAt: string;
  specialRequests?: string;
}

export interface SearchFilters {
  destination: string; // district or spot name or empty
  checkIn: string;
  checkOut: string;
  guests: number;
  minPriceMGA?: number;
  maxPriceMGA?: number;
  amenities: string[];
  minRating: number;
}
