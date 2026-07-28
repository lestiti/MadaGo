import React from 'react';
import { useApp } from '../context/AppContext';
import { MAJUNGA_DISTRICTS } from '../data/majungaData';
import { Search, Calendar, Users, MapPin, Sparkles, Sun, Palmtree, SlidersHorizontal } from 'lucide-react';

export const SearchHero: React.FC = () => {
  const { filters, setFilters, resetFilters, hotels } = useApp();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Scroll smoothly to hotels list section
    const hotelSection = document.getElementById('hotels-list-section');
    if (hotelSection) {
      hotelSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const setDistrict = (district: string) => {
    setFilters(prev => ({
      ...prev,
      destination: district === 'Tous les secteurs' ? '' : district
    }));
  };

  return (
    <div className="relative overflow-hidden text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-amber-500/20 min-h-[500px] flex items-center justify-center">
      {/* High Quality Tropical Beach Background Image with Living Motion */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-kenburns transition-all"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80')`
        }}
      />

      {/* Living Water Sheen Reflection */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/10 to-transparent pointer-events-none animate-wave-glimmer" />

      {/* Live Badge in corner of Hero */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[10px] font-bold">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-live-pulse" />
        <span>VUE EN DIRECT MAJUNGA</span>
      </div>

      {/* Balanced Overlay: Subtle dark gradient allowing full visibility of the beach & ocean while enhancing text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/55 via-teal-950/35 to-emerald-950/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 via-transparent to-emerald-950/40" />

      {/* Ambient Tropical Sun Light & Palm Glow accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Hero Title & Tropical Tagline */}
        <div className="text-center mb-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-amber-400/60 text-amber-300 text-xs font-semibold mb-4 backdrop-blur-md shadow-xl">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Soleil, Plages Chaudes & Coucher de Soleil Inoubliable</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-balance drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Réservez vos vacances à <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">Majunga</span> en temps réel
          </h1>
          <p className="text-white text-sm sm:text-base leading-relaxed font-medium max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Hôtels d'exception du Bord de Mer aux plages sauvages d'Antsanitia. Disponibilité garantie, paiement Mobile Money (Mvola, Orange, Airtel) et réservation instantanée.
          </p>
        </div>

        {/* Search Card Box */}
        <div className="bg-emerald-900/95 backdrop-blur-xl p-4 sm:p-6 rounded-3xl border border-amber-400/30 shadow-2xl shadow-emerald-950/80">
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            
            {/* Field 1: Destination District */}
            <div className="bg-emerald-950/80 p-3 rounded-2xl border border-emerald-700/60 focus-within:border-amber-400 transition-all">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Secteur à Majunga
              </label>
              <select
                value={filters.destination || 'Tous les secteurs'}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-transparent text-white font-medium text-sm focus:outline-none cursor-pointer"
              >
                {MAJUNGA_DISTRICTS.map((d) => (
                  <option key={d} value={d} className="bg-emerald-950 text-white">
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 2: Dates Check-In / Check-Out */}
            <div className="bg-emerald-950/80 p-3 rounded-2xl border border-emerald-700/60 focus-within:border-amber-400 transition-all">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                Arrivée - Départ
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={filters.checkIn}
                  onChange={(e) => setFilters(prev => ({ ...prev, checkIn: e.target.value }))}
                  className="bg-transparent text-white font-medium text-xs sm:text-sm focus:outline-none w-full cursor-pointer"
                />
                <span className="text-emerald-400 font-bold">-</span>
                <input
                  type="date"
                  value={filters.checkOut}
                  onChange={(e) => setFilters(prev => ({ ...prev, checkOut: e.target.value }))}
                  className="bg-transparent text-white font-medium text-xs sm:text-sm focus:outline-none w-full cursor-pointer"
                />
              </div>
            </div>

            {/* Field 3: Guests count */}
            <div className="bg-emerald-950/80 p-3 rounded-2xl border border-emerald-700/60 focus-within:border-amber-400 transition-all">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                Voyageurs
              </label>
              <select
                value={filters.guests}
                onChange={(e) => setFilters(prev => ({ ...prev, guests: Number(e.target.value) }))}
                className="w-full bg-transparent text-white font-medium text-sm focus:outline-none cursor-pointer"
              >
                <option value={1} className="bg-emerald-950 text-white">1 Voyageur Solo</option>
                <option value={2} className="bg-emerald-950 text-white">2 Voyageurs (Couple)</option>
                <option value={3} className="bg-emerald-950 text-white">3 Voyageurs</option>
                <option value={4} className="bg-emerald-950 text-white">4+ Voyageurs (Famille / Amis)</option>
              </select>
            </div>

            {/* Field 4: Search Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-emerald-950 font-extrabold text-base rounded-2xl shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Search className="w-5 h-5 stroke-[2.5]" />
                <span>Rechercher</span>
              </button>
            </div>
          </form>

          {/* Quick Filter Badges */}
          <div className="mt-4 pt-3 border-t border-emerald-800/60 flex items-center gap-2 text-xs overflow-x-auto no-scrollbar py-1">
            <span className="text-emerald-300/80 font-bold flex items-center gap-1 flex-shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" /> Filtres:
            </span>
            <div className="flex items-center gap-2 flex-nowrap sm:flex-wrap">
              {[
                { label: 'Tous', val: '' },
                { label: '🏖️ Bord de Mer', val: 'Bord de Mer' },
                { label: '🌊 Petite Plage', val: 'Petite Plage' },
                { label: '🌴 Amborovy', val: 'Amborovy' },
                { label: '🌺 Antsanitia', val: 'Antsanitia' },
                { label: '🏙️ Centre-Ville', val: 'Centre-Ville' }
              ].map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => setDistrict(chip.val)}
                  className={`px-3 py-1.5 rounded-full font-medium transition-all flex-shrink-0 text-xs min-h-[32px] ${
                    (filters.destination === chip.val || (chip.val === '' && !filters.destination))
                      ? 'bg-amber-400 text-emerald-950 font-bold shadow-sm'
                      : 'bg-emerald-950/60 text-emerald-200 border border-emerald-800 hover:border-amber-400/50'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {filters.destination && (
              <button
                onClick={resetFilters}
                className="text-amber-300 underline font-semibold text-xs ml-auto hover:text-white"
              >
                Réinitialiser les filtres
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
