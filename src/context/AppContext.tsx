import React, { createContext, useContext, useState, useEffect } from 'react';
import { Hotel, TouristSpot, HotelReview, Booking, ViewMode, Currency, SearchFilters, Room } from '../types';
import { INITIAL_HOTELS, MAJUNGA_SPOTS, INITIAL_REVIEWS, INITIAL_BOOKINGS, MGA_PER_EUR } from '../data/majungaData';

interface AppContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (amountMGA: number) => string;
  
  hotels: Hotel[];
  spots: TouristSpot[];
  reviews: HotelReview[];
  bookings: Booking[];
  favorites: string[]; // hotel IDs
  toggleFavorite: (hotelId: string) => void;

  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  resetFilters: () => void;

  // Selected state for modals
  selectedHotel: Hotel | null;
  setSelectedHotel: (hotel: Hotel | null) => void;
  bookingModalData: { hotel: Hotel; room: Room } | null;
  setBookingModalData: (data: { hotel: Hotel; room: Room } | null) => void;
  
  // Actions
  createBooking: (bookingData: Omit<Booking, 'id' | 'reference' | 'createdAt' | 'bookingStatus' | 'paymentStatus'>) => Booking;
  cancelBooking: (bookingId: string) => void;
  updateBookingStatus: (bookingId: string, status: 'confirmed' | 'checked_in' | 'cancelled') => void;
  
  // Owner actions
  selectedOwnerHotelId: string;
  setSelectedOwnerHotelId: (id: string) => void;
  updateRoomAvailability: (hotelId: string, roomId: string, availableUnits: number) => void;
  updateRoomPrice: (hotelId: string, roomId: string, priceMGA: number) => void;
  addHotelRoom: (hotelId: string, room: Omit<Room, 'id'>) => void;
  addReviewReply: (reviewId: string, replyComment: string) => void;
  addReview: (review: Omit<HotelReview, 'id' | 'date'>) => void;

  // Notifications / Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('public');
  const [currency, setCurrency] = useState<Currency>('MGA');
  const [hotels, setHotels] = useState<Hotel[]>(INITIAL_HOTELS);
  const [spots] = useState<TouristSpot[]>(MAJUNGA_SPOTS);
  const [reviews, setReviews] = useState<HotelReview[]>(INITIAL_REVIEWS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [favorites, setFavorites] = useState<string[]>(['hotel-baobab-tree']);

  const [selectedOwnerHotelId, setSelectedOwnerHotelId] = useState<string>('hotel-baobab-tree');
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [bookingModalData, setBookingModalData] = useState<{ hotel: Hotel; room: Room } | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [filters, setFilters] = useState<SearchFilters>({
    destination: '',
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    guests: 2,
    amenities: [],
    minRating: 0
  });

  const resetFilters = () => {
    setFilters({
      destination: '',
      checkIn: new Date().toISOString().split('T')[0],
      checkOut: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      guests: 2,
      amenities: [],
      minRating: 0
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const toggleFavorite = (hotelId: string) => {
    setFavorites(prev => 
      prev.includes(hotelId) ? prev.filter(id => id !== hotelId) : [...prev, hotelId]
    );
    const isFav = favorites.includes(hotelId);
    showToast(isFav ? 'Retiré de vos favoris' : 'Ajouté à vos favoris de vacances à Majunga ❤️');
  };

  const formatPrice = (amountMGA: number): string => {
    if (currency === 'EUR') {
      const eur = amountMGA / MGA_PER_EUR;
      return `${Math.round(eur)} €`;
    }
    // Format MGA e.g., "320 000 Ar"
    return `${amountMGA.toLocaleString('fr-FR')} Ar`;
  };

  const createBooking = (bookingInput: Omit<Booking, 'id' | 'reference' | 'createdAt' | 'bookingStatus' | 'paymentStatus'>): Booking => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const reference = `MJG-${new Date().getFullYear()}-${randomNum}`;
    
    const newBooking: Booking = {
      ...bookingInput,
      id: `bk-${Date.now()}`,
      reference,
      paymentStatus: 'paid',
      bookingStatus: 'confirmed',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    // Update real-time availability in hotel room state
    setHotels(prevHotels =>
      prevHotels.map(h => {
        if (h.id === newBooking.hotelId) {
          return {
            ...h,
            rooms: h.rooms.map(r => {
              if (r.id === newBooking.roomId) {
                return {
                  ...r,
                  availableUnits: Math.max(0, r.availableUnits - 1)
                };
              }
              return r;
            })
          };
        }
        return h;
      })
    );

    setBookings(prev => [newBooking, ...prev]);
    showToast(`Réservation ${reference} confirmée avec succès ! Bon voyage à Majunga 🌴`);
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    const targetBooking = bookings.find(b => b.id === bookingId);
    if (!targetBooking) return;

    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, bookingStatus: 'cancelled', paymentStatus: 'cancelled' } : b)
    );

    // Restore availability
    setHotels(prevHotels =>
      prevHotels.map(h => {
        if (h.id === targetBooking.hotelId) {
          return {
            ...h,
            rooms: h.rooms.map(r => {
              if (r.id === targetBooking.roomId) {
                return {
                  ...r,
                  availableUnits: r.availableUnits + 1
                };
              }
              return r;
            })
          };
        }
        return h;
      })
    );

    showToast(`Réservation ${targetBooking.reference} annulée.`);
  };

  const updateBookingStatus = (bookingId: string, status: 'confirmed' | 'checked_in' | 'cancelled') => {
    setBookings(prev =>
      prev.map(b => b.id === bookingId ? { ...b, bookingStatus: status } : b)
    );
    showToast(`Statut de la réservation mis à jour : ${status.toUpperCase()}`);
  };

  const updateRoomAvailability = (hotelId: string, roomId: string, availableUnits: number) => {
    setHotels(prev =>
      prev.map(h => {
        if (h.id === hotelId) {
          return {
            ...h,
            rooms: h.rooms.map(r => r.id === roomId ? { ...r, availableUnits } : r)
          };
        }
        return h;
      })
    );
    showToast('Disponibilité mise à jour en temps réel');
  };

  const updateRoomPrice = (hotelId: string, roomId: string, priceMGA: number) => {
    setHotels(prev =>
      prev.map(h => {
        if (h.id === hotelId) {
          return {
            ...h,
            rooms: h.rooms.map(r => r.id === roomId ? { ...r, priceMGA } : r)
          };
        }
        return h;
      })
    );
    showToast('Tarif mis à jour sur la plateforme');
  };

  const addHotelRoom = (hotelId: string, roomData: Omit<Room, 'id'>) => {
    const newRoom: Room = {
      ...roomData,
      id: `room-${Date.now()}`
    };
    setHotels(prev =>
      prev.map(h => {
        if (h.id === hotelId) {
          return {
            ...h,
            rooms: [...h.rooms, newRoom]
          };
        }
        return h;
      })
    );
    showToast(`Nouvelle chambre "${newRoom.name}" ajoutée !`);
  };

  const addReviewReply = (reviewId: string, replyComment: string) => {
    const nowStr = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    setReviews(prev =>
      prev.map(rev => {
        if (rev.id === reviewId) {
          return {
            ...rev,
            ownerReply: {
              date: nowStr,
              comment: replyComment
            }
          };
        }
        return rev;
      })
    );
    showToast('Réponse envoyée au client');
  };

  const addReview = (reviewInput: Omit<HotelReview, 'id' | 'date'>) => {
    const nowStr = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    const newRev: HotelReview = {
      ...reviewInput,
      id: `rev-${Date.now()}`,
      date: nowStr
    };
    setReviews(prev => [newRev, ...prev]);
    showToast('Votre avis a été publié ! Misaotra betsaka.');
  };

  return (
    <AppContext.Provider
      value={{
        viewMode,
        setViewMode,
        currency,
        setCurrency,
        formatPrice,
        hotels,
        spots,
        reviews,
        bookings,
        favorites,
        toggleFavorite,
        filters,
        setFilters,
        resetFilters,
        selectedHotel,
        setSelectedHotel,
        bookingModalData,
        setBookingModalData,
        createBooking,
        cancelBooking,
        updateBookingStatus,
        selectedOwnerHotelId,
        setSelectedOwnerHotelId,
        updateRoomAvailability,
        updateRoomPrice,
        addHotelRoom,
        addReviewReply,
        addReview,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
