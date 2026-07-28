import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { SearchHero } from './components/SearchHero';
import { HotelCard } from './components/HotelCard';
import { HotelDetailModal } from './components/HotelDetailModal';
import { BookingModal } from './components/BookingModal';
import { SpotsSection } from './components/SpotsSection';
import { InteractiveMap } from './components/InteractiveMap';
import { OwnerDashboard } from './components/OwnerDashboard/OwnerDashboard';
import { MobileBottomNav } from './components/MobileBottomNav';
import { NotificationToast } from './components/NotificationToast';
import { SlidersHorizontal, Sun, MapPin, ShieldCheck, Heart, Sparkles, Palmtree, Anchor } from 'lucide-react';

const MainContent: React.FC = () => {
  const { viewMode, hotels, filters, setFilters, selectedHotel, bookingModalData } = useApp();
  const [sortBy, setSortBy] = useState<'recommended' | 'price_asc' | 'price_desc' | 'rating'>('recommended');

  // Filter hotels based on active search criteria
  const filteredHotels = hotels.filter((hotel) => {
    // Destination filter
    if (filters.destination && filters.destination !== 'Tous les secteurs') {
      if (hotel.district.toLowerCase() !== filters.destination.toLowerCase()) {
        return false;
      }
    }
    // Guests filter
    const maxHotelCap = Math.max(...hotel.rooms.map(r => r.capacity));
    if (maxHotelCap < filters.guests) {
      return false;
    }
    return true;
  });

  // Sort hotels
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    const minPriceA = Math.min(...a.rooms.map(r => r.priceMGA));
    const minPriceB = Math.min(...b.rooms.map(r => r.priceMGA));

    if (sortBy === 'price_asc') return minPriceA - minPriceB;
    if (sortBy === 'price_desc') return minPriceB - minPriceA;
    if (sortBy === 'rating') return b.starRating - a.starRating;
    return a.featured ? -1 : 1;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20 md:pb-12">
      
      {/* Top Header */}
      <Header />

      {/* RENDER MODE SWITCH: OWNER ADMIN VIEW vs PUBLIC TOURIST VIEW */}
      {viewMode === 'owner' ? (
        <OwnerDashboard />
      ) : (
        <main>
          {/* Catchy Tropical Hero & Search */}
          <SearchHero />

          {/* HOTELS LIST SECTION */}
          <section id="hotels-list-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
            
            {/* Header & Sort Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Hôtels & Resorts à Majunga</span>
                  <span className="text-xs bg-amber-100 text-amber-900 font-extrabold px-3 py-1 rounded-full border border-amber-300">
                    {sortedHotels.length} disponibles
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {filters.destination ? `Résultats pour "${filters.destination}"` : 'Tous les établissements sélectionnés au cœur de Majunga'}
                </p>
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm text-xs font-bold">
                <span className="text-slate-400 pl-2">Trier par:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-slate-800 font-extrabold focus:outline-none cursor-pointer pr-2"
                >
                  <option value="recommended">⭐ Recommandés</option>
                  <option value="price_asc">Prix: Moins cher</option>
                  <option value="price_desc">Prix: Plus élevé</option>
                  <option value="rating">Mieux notés</option>
                </select>
              </div>
            </div>

            {/* Hotel Cards Grid */}
            {sortedHotels.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-300 text-center space-y-3">
                <div className="text-4xl">🌴</div>
                <h3 className="text-lg font-black text-slate-900">Aucun hôtel ne correspond à votre recherche</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Essayez de réinitialiser le secteur ou de changer les dates de séjour pour trouver votre hébergement à Majunga.
                </p>
                <button
                  onClick={() => setFilters(prev => ({ ...prev, destination: '' }))}
                  className="px-4 py-2 bg-amber-400 text-emerald-950 font-bold text-xs rounded-xl shadow-md"
                >
                  Afficher tous les hôtels
                </button>
              </div>
            )}

          </section>

          {/* INTERACTIVE MAP SECTION */}
          <section id="map-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InteractiveMap />
          </section>

          {/* SPOTS TOURISTIQUES SECTION */}
          <div id="spots-section">
            <SpotsSection />
          </div>

          {/* TROPICAL FOOTER */}
          <footer className="bg-emerald-950 text-emerald-100 mt-16 border-t border-emerald-800/60 pt-12 pb-20 md:pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="bg-amber-400 p-2 rounded-xl text-emerald-950">
                    <Sun className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-black text-white">MadaGo <span className="text-amber-400">Majunga</span></span>
                </div>
                <p className="text-xs text-emerald-200/80 leading-relaxed">
                  Plateforme officielle de réservation directe pour la Cité des Fleurs. Hôtels, bungalows pieds dans l'eau & excursions touristiques au meilleur tarif.
                </p>
              </div>

              <div>
                <h4 className="text-amber-300 font-extrabold text-xs uppercase tracking-wider mb-3">Secteurs Majeurs</h4>
                <ul className="space-y-2 text-xs text-emerald-200/80 font-medium">
                  <li>• Amborovy & Petite Plage</li>
                  <li>• Promenade du Bord de Mer</li>
                  <li>• Plage du Grand Pavois</li>
                  <li>• Plage Sauvage d'Antsanitia</li>
                  <li>• Port & Traversée Katsepy</li>
                </ul>
              </div>

              <div>
                <h4 className="text-amber-300 font-extrabold text-xs uppercase tracking-wider mb-3">Moyens de Paiement</h4>
                <div className="space-y-2 text-xs text-emerald-200/80">
                  <p>✔ Mvola (Telma Madagascar)</p>
                  <p>✔ Orange Money (#144*)</p>
                  <p>✔ Airtel Money (*133#)</p>
                  <p>✔ Carte Visa & Mastercard</p>
                </div>
              </div>

              <div>
                <h4 className="text-amber-300 font-extrabold text-xs uppercase tracking-wider mb-3">Assistance Voyageur</h4>
                <p className="text-xs text-emerald-200/80 leading-relaxed mb-2">
                  Besoin d'un transfert aéroport Amborovy ou d'un conseil d'excursion ?
                </p>
                <div className="text-xs font-bold text-white bg-emerald-900 p-3 rounded-xl border border-emerald-800">
                  📞 Hotline Majunga: +261 34 00 123 45
                </div>
              </div>

            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-emerald-900 flex flex-col sm:flex-row justify-between items-center text-[11px] text-emerald-400">
              <p>© 2026 MadaGo Majunga. Tous droits réservés. Évasion & Liberté.</p>
              <p>Mora Mora sous le soleil de Mahajanga 🌴</p>
            </div>
          </footer>
        </main>
      )}

      {/* MODALS & OVERLAYS */}
      {selectedHotel && <HotelDetailModal />}
      {bookingModalData && <BookingModal />}
      <NotificationToast />
      <MobileBottomNav />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
