import React, { useState } from 'react';
import { Hotel } from '../types';
import { useApp } from '../context/AppContext';
import { Star, MapPin, Heart, Sparkles, ChevronRight } from 'lucide-react';

interface HotelCardProps {
  hotel: Hotel;
  /** Décale le départ de l'animation pour éviter un mouvement synchrone sur toute la grille. */
  index?: number;
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, index = 0 }) => {
  const { formatPrice, favorites, toggleFavorite, setSelectedHotel, reviews } = useApp();
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  const isFavorite = favorites.includes(hotel.id);

  // Calculate review score for this hotel
  const hotelReviews = reviews.filter(r => r.hotelId === hotel.id);
  const avgRating = hotelReviews.length > 0
    ? (hotelReviews.reduce((sum, r) => sum + r.rating, 0) / hotelReviews.length).toFixed(1)
    : (hotel.starRating + 0.8).toFixed(1);

  // Lowest room price
  const lowestPriceMGA = Math.min(...hotel.rooms.map(r => r.priceMGA));

  // Total available units across rooms
  const totalAvailable = hotel.rooms.reduce((sum, r) => sum + r.availableUnits, 0);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-emerald-900/10 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
      
      {/* Hotel Image Container with Living Video Motion */}
      <div
        className="kb-frame relative h-56 sm:h-64 bg-slate-900 group/img"
        style={{ '--kb-delay': `${-(index % 6) * 2.7}s` } as React.CSSProperties}
      >
        <img
          key={currentImgIdx}
          src={hotel.gallery[currentImgIdx] || hotel.mainImage}
          alt={hotel.name}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover kb ${index % 2 === 0 ? 'kb--a' : 'kb--b'}`}
        />

        {/* Shimmering Light Surface Reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-200/15 to-transparent pointer-events-none animate-wave-glimmer" />

        {/* Live Motion Badge */}
        <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-amber-300 text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-amber-400/30 flex items-center gap-1 z-10 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-live-pulse" />
          <span>VUE DYNAMIQUE</span>
        </div>
        
        {/* Top Badges overlay */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none">
          <div className="flex flex-col gap-1.5 items-start">
            {hotel.promoTag && (
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-emerald-950 font-black text-xs px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                {hotel.promoTag}
              </span>
            )}
            <span className="bg-emerald-950/80 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-700/50 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-400" />
              {hotel.district}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(hotel.id);
            }}
            className="pointer-events-auto p-2.5 bg-white/90 backdrop-blur-md hover:bg-white text-emerald-950 rounded-full shadow-md transition-transform active:scale-90"
            title="Ajouter aux favoris"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
          </button>
        </div>

        {/* Bottom gallery dot preview indicators */}
        {hotel.gallery.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {hotel.gallery.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImgIdx(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImgIdx ? 'bg-amber-400 w-4' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Hotel Card Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row: Title & Rating */}
          <div className="flex justify-between items-start gap-2 mb-2">
            <div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                {hotel.name}
              </h3>
              <p className="text-xs text-slate-500 font-medium italic">
                {hotel.tagline}
              </p>
            </div>
            
            {/* Rating Box */}
            <div className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-2xl flex items-center gap-1 flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span className="text-xs font-black text-amber-950">{avgRating}</span>
              <span className="text-[10px] text-slate-500 font-medium">({hotelReviews.length || 8})</span>
            </div>
          </div>

          {/* Distance from spot */}
          <p className="text-xs text-emerald-800 font-semibold mb-3 flex items-center gap-1 bg-emerald-50 py-1 px-2.5 rounded-lg w-fit">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {hotel.featuredSpotDistance}
          </p>

          {/* Amenities Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {hotel.amenities.slice(0, 4).map((a) => (
              <span key={a} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                {a}
              </span>
            ))}
            {hotel.amenities.length > 4 && (
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                +{hotel.amenities.length - 4} autres
              </span>
            )}
          </div>
        </div>

        {/* Footer: Price + Real-time availability & CTA */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">À partir de</div>
            <div className="text-xl font-black text-emerald-950">
              {formatPrice(lowestPriceMGA)}
              <span className="text-xs text-slate-500 font-normal"> / nuit</span>
            </div>
            {/* Availability status */}
            <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {totalAvailable > 0 ? `${totalAvailable} chambres dispo` : 'Dernières disponibilités'}
            </div>
          </div>

          <button
            onClick={() => setSelectedHotel(hotel)}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
          >
            <span>Voir & Réserver</span>
            <ChevronRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>

      </div>
    </div>
  );
};
