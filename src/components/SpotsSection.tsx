import React from 'react';
import { useApp } from '../context/AppContext';
import { Compass, MapPin, Sun, Navigation } from 'lucide-react';

export const SpotsSection: React.FC = () => {
  const { spots, setFilters } = useApp();

  const filterNearbyHotels = (spotDistrictHint: string) => {
    setFilters(prev => ({ ...prev, destination: spotDistrictHint }));
    const section = document.getElementById('hotels-list-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-emerald-900/10 via-amber-500/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              <span>Incontournables à Visiter</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Les Merveilles Touristiques de <span className="text-emerald-700">Majunga</span>
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Des canyons flamboyants du Cirque Rouge aux eaux émeraudes de Petite Plage.
            </p>
          </div>
        </div>

        {/* Spots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spots.map((spot, index) => (
            <div
              key={spot.id}
              className="bg-white rounded-3xl overflow-hidden border border-emerald-900/10 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              {/* Spot Image with Living Motion */}
              <div
                className="kb-frame relative h-52 bg-slate-900 group/spot"
                style={{ '--kb-delay': `${-(index % 5) * 3.4}s` } as React.CSSProperties}
              >
                <img
                  src={spot.image}
                  alt={spot.name}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover kb ${index % 2 === 0 ? 'kb--b' : 'kb--c'}`}
                />
                
                {/* Light Sheen */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/15 to-transparent pointer-events-none animate-wave-glimmer" />

                <div className="absolute top-3 left-3 bg-amber-400 text-emerald-950 font-extrabold text-xs px-3 py-1 rounded-full shadow-md z-10">
                  {spot.category}
                </div>

                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-amber-300 text-[9px] font-black px-2 py-0.5 rounded-full border border-amber-400/40 flex items-center gap-1 z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-live-pulse" />
                  <span>DIRECT</span>
                </div>
              </div>

              {/* Spot Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center justify-between">
                    <span>{spot.name}</span>
                  </h3>
                  
                  <p className="text-xs text-slate-500 font-medium mb-2 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    {spot.distanceFromCenter}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {spot.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 bg-amber-50/50 p-3 rounded-2xl">
                  <div className="text-[11px] font-bold text-amber-900 flex items-center gap-1 mb-1">
                    <Sun className="w-3 h-3 text-amber-600" /> Moment idéal:
                  </div>
                  <p className="text-[11px] text-slate-600 font-medium leading-snug">
                    {spot.bestTimeToVisit}
                  </p>

                  <button
                    onClick={() => {
                      if (spot.name.includes('Cirque') || spot.name.includes('Amborovy') || spot.name.includes('Petite Plage')) {
                        filterNearbyHotels('Amborovy');
                      } else if (spot.name.includes('Baobab')) {
                        filterNearbyHotels('Bord de Mer');
                      } else {
                        filterNearbyHotels('');
                      }
                    }}
                    className="mt-3 w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-amber-300" />
                    <span>Hôtels proches de ce lieu</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
