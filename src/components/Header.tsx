import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Heart, Building2, MapPin, Compass, Thermometer, PhoneCall, Sparkles, Search, ChevronUp } from 'lucide-react';

export const Header: React.FC = () => {
  const { viewMode, setViewMode, currency, setCurrency, favorites, setSelectedHotel } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Toggle scrolled floating glass state smoothly
      if (currentScrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top micro bar for tropical info - collapses smoothly when scrolling */}
      <div 
        className={`bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-950 text-amber-100 text-[11px] px-4 sm:px-6 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'max-h-0 opacity-0 py-0 overflow-hidden border-none' 
            : 'max-h-10 opacity-100 py-1.5 border-b border-emerald-800/30'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center font-medium">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
            <span className="truncate">Mahajanga, Madagascar • La Cité des Fleurs & des Sunsets</span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-emerald-200/90">
            <span className="flex items-center gap-1.5">
              <Thermometer className="w-3.5 h-3.5 text-amber-300" />
              31°C • Météo idéale
            </span>
            <span className="flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
              Conciergerie: +261 34 40 000 00
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar Wrapper: Transforms smoothly into a Floating Glass Pill when scrolled */}
      <div className={`transition-all duration-500 ease-out ${isScrolled ? 'px-2 sm:px-6 pt-1.5 pb-1' : ''}`}>
        <div 
          className={`mx-auto transition-all duration-500 ease-out relative ${
            isScrolled 
              ? 'max-w-6xl bg-emerald-950/90 backdrop-blur-2xl border border-amber-400/35 rounded-2xl sm:rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.6)] py-1.5 sm:py-2 px-2 sm:px-6 ring-1 ring-white/10' 
              : 'max-w-full bg-emerald-950/90 backdrop-blur-md border-b border-emerald-800/40 py-2.5 sm:py-3.5 px-2.5 sm:px-8'
          }`}
        >
          {/* Subtle Golden Glow Line at bottom of floating island */}
          {isScrolled && (
            <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
          )}

          <div className="flex items-center justify-between gap-1 sm:gap-3">
            
            {/* Brand Logo & Tagline */}
            <div 
              className="flex items-center gap-1.5 sm:gap-2.5 cursor-pointer group select-none flex-shrink-0"
              onClick={() => {
                setSelectedHotel(null);
                scrollToTop();
              }}
            >
              <div className="relative bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl shadow-lg shadow-amber-500/20 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                <Sun className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-950 stroke-[2.5]" />
                <span className="absolute -bottom-1 -right-1 text-[8px] sm:text-[9px] bg-emerald-950 text-amber-300 px-1 py-0.1 rounded-full font-extrabold border border-amber-400 shadow-sm leading-none">
                  MJG
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-black text-base sm:text-2xl tracking-tight bg-gradient-to-r from-amber-300 via-emerald-100 to-teal-100 bg-clip-text text-transparent">
                    MadaGo <span className="text-amber-400">Majunga</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest bg-amber-400/15 text-amber-300 px-1.5 py-0.5 rounded-full border border-amber-400/30 hidden md:flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                    Lagon
                  </span>
                </div>
                {!isScrolled && (
                  <p className="text-[11px] text-emerald-300/80 font-medium hidden md:block">
                    Réservation d'hôtels & spots en temps réel
                  </p>
                )}
              </div>
            </div>

            {/* Quick search shortcut when floating on large screens */}
            {isScrolled && (
              <button 
                onClick={scrollToTop}
                className="hidden xl:flex items-center gap-2 text-xs font-semibold px-3 py-1.5 bg-emerald-900/60 hover:bg-emerald-800 text-amber-200 rounded-full border border-amber-400/25 transition-all hover:border-amber-400/60 shadow-inner group"
              >
                <Search className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Rechercher un hôtel</span>
                <ChevronUp className="w-3.5 h-3.5 text-amber-400/70" />
              </button>
            )}

            {/* Action Controls & Navigation */}
            <div className="flex items-center gap-1 sm:gap-2.5 flex-shrink-0">
              
              {/* Currency Switcher */}
              <div className="bg-emerald-900/80 backdrop-blur-md p-0.5 rounded-lg sm:rounded-xl border border-emerald-700/50 flex items-center shadow-inner flex-shrink-0">
                <button
                  onClick={() => setCurrency('MGA')}
                  className={`px-1.5 sm:px-2.5 py-1 text-[10px] sm:text-xs font-bold rounded-md sm:rounded-lg transition-all duration-200 ${
                    currency === 'MGA' 
                      ? 'bg-amber-400 text-emerald-950 shadow-md font-black' 
                      : 'text-emerald-300/80 hover:text-white'
                  }`}
                >
                  Ar
                </button>
                <button
                  onClick={() => setCurrency('EUR')}
                  className={`px-1.5 sm:px-2.5 py-1 text-[10px] sm:text-xs font-bold rounded-md sm:rounded-lg transition-all duration-200 ${
                    currency === 'EUR' 
                      ? 'bg-amber-400 text-emerald-950 shadow-md font-black' 
                      : 'text-emerald-300/80 hover:text-white'
                  }`}
                >
                  €
                </button>
              </div>

              {/* View Mode Switcher: Tourist vs Owner */}
              <div className="bg-emerald-900/90 p-0.5 sm:p-1 rounded-lg sm:rounded-2xl border border-amber-400/30 flex items-center shadow-lg flex-shrink-0">
                <button
                  onClick={() => setViewMode('public')}
                  title="Vue Public"
                  className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-md sm:rounded-xl transition-all duration-200 ${
                    viewMode === 'public'
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md font-extrabold'
                      : 'text-emerald-300/80 hover:text-white'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Public</span>
                </button>
                <button
                  onClick={() => setViewMode('owner')}
                  title="Espace Pro / Propriétaire"
                  className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-md sm:rounded-xl transition-all duration-200 ${
                    viewMode === 'owner'
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-emerald-950 shadow-md font-black'
                      : 'text-emerald-300/80 hover:text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Pro</span>
                </button>
              </div>

              {/* Favorites Button Badge */}
              {viewMode === 'public' && (
                <div className="relative flex-shrink-0">
                  <button 
                    className="p-1.5 sm:p-2 bg-emerald-900/60 hover:bg-emerald-800 text-amber-300 rounded-lg sm:rounded-xl border border-emerald-700/50 hover:border-amber-400/40 transition-all duration-200 active:scale-95 flex items-center justify-center"
                    title="Vos favoris enregistrés"
                  >
                    <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${favorites.length > 0 ? 'fill-amber-400 text-amber-400' : 'text-amber-300/70'}`} />
                    {favorites.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-amber-400 text-emerald-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-emerald-950 shadow-md animate-pulse">
                        {favorites.length}
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};


