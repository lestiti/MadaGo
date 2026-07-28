import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, Compass, Heart, Building2, MapPin } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { viewMode, setViewMode, favorites, setSelectedHotel } = useApp();

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-emerald-950/95 backdrop-blur-2xl border-t border-amber-400/20 text-emerald-100 px-3 py-2 flex items-center justify-around shadow-[0_-10px_30px_rgba(0,0,0,0.5)] pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      
      {/* Tab 1: Rechercher Hôtels */}
      <button
        onClick={() => {
          setViewMode('public');
          setSelectedHotel(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all py-1 px-2.5 rounded-xl ${
          viewMode === 'public' ? 'text-amber-300 bg-amber-400/10' : 'text-emerald-300/80 hover:text-white'
        }`}
      >
        <Search className="w-4 h-4 stroke-[2.5]" />
        <span>Hôtels</span>
      </button>

      {/* Tab 2: Tourist Spots */}
      <button
        onClick={() => {
          setViewMode('public');
          const el = document.getElementById('spots-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-emerald-300/80 hover:text-white transition-all py-1 px-2.5 rounded-xl"
      >
        <Compass className="w-4 h-4" />
        <span>Spots</span>
      </button>

      {/* Tab 3: Carte Interactive */}
      <button
        onClick={() => {
          setViewMode('public');
          const el = document.getElementById('map-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-emerald-300/80 hover:text-white transition-all py-1 px-2.5 rounded-xl"
      >
        <MapPin className="w-4 h-4" />
        <span>Carte</span>
      </button>

      {/* Tab 4: Favoris */}
      {viewMode === 'public' && (
        <button
          onClick={() => {
            const el = document.getElementById('hotels-list-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="relative flex flex-col items-center gap-1 text-[10px] font-bold text-emerald-300/80 hover:text-white transition-all py-1 px-2.5 rounded-xl"
        >
          <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-amber-400 text-amber-400' : ''}`} />
          <span>Favoris</span>
          {favorites.length > 0 && (
            <span className="absolute top-0 right-1.5 bg-amber-400 text-emerald-950 text-[8px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">
              {favorites.length}
            </span>
          )}
        </button>
      )}

      {/* Tab 5: Espace Admin Switch */}
      <button
        onClick={() => {
          setViewMode(viewMode === 'public' ? 'owner' : 'public');
        }}
        className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all py-1 px-2.5 rounded-xl ${
          viewMode === 'owner' ? 'text-amber-400 bg-amber-400/10' : 'text-emerald-300/80 hover:text-white'
        }`}
      >
        <Building2 className="w-4 h-4" />
        <span>{viewMode === 'owner' ? 'Public' : 'Espace Pro'}</span>
      </button>

    </nav>
  );
};

