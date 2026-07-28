import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Hotel, TouristSpot } from '../types';
import L from 'leaflet';

export const InteractiveMap: React.FC = () => {
  const { hotels, spots, setSelectedHotel, formatPrice } = useApp();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Inject Leaflet CSS if missing
    if (!document.getElementById('leaflet-css-link')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css-link';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // Majunga Coordinates Center
    const majungaCenter: [number, number] = [-15.7000, 46.3300];

    // Initialize Map if not initialized
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: majungaCenter,
        zoom: 11,
        scrollWheelZoom: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors • Majunga Travel'
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear existing markers if any
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add Hotel Markers (Emerald/Teal Pins)
    hotels.forEach((hotel) => {
      const lowestPrice = Math.min(...hotel.rooms.map(r => r.priceMGA));
      
      const hotelIcon = L.divIcon({
        className: 'custom-hotel-pin',
        html: `
          <div style="
            background: #064e3b; 
            color: #fef3c7; 
            border: 2px solid #f59e0b; 
            border-radius: 12px; 
            padding: 4px 8px; 
            font-size: 11px; 
            font-weight: 800; 
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 4px;
          ">
            <span>🏨 ${hotel.name.split(' ')[0]}</span>
            <span style="background: #f59e0b; color: #064e3b; padding: 1px 4px; border-radius: 6px; font-size: 10px;">
              ${formatPrice(lowestPrice)}
            </span>
          </div>
        `,
        iconSize: [120, 32],
        iconAnchor: [60, 16]
      });

      const marker = L.marker([hotel.coordinates.lat, hotel.coordinates.lng], { icon: hotelIcon }).addTo(map);

      const popupHtml = `
        <div style="font-family: system-ui, sans-serif; width: 200px; text-align: left;">
          <div style="overflow: hidden; border-radius: 8px; margin-bottom: 6px; height: 110px;">
            <img src="${hotel.mainImage}" class="animate-kenburns" style="width: 100%; height: 100%; object-fit: cover;" />
          </div>
          <h4 style="margin: 0; font-size: 14px; font-weight: 800; color: #064e3b;">${hotel.name}</h4>
          <p style="margin: 2px 0 6px 0; font-size: 11px; color: #64748b;">${hotel.district} • ${hotel.starRating}★</p>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
            <span style="font-weight: 800; font-size: 13px; color: #064e3b;">${formatPrice(lowestPrice)}</span>
            <button id="btn-hotel-${hotel.id}" style="
              background: #f59e0b; 
              color: #064e3b; 
              border: none; 
              padding: 4px 8px; 
              border-radius: 6px; 
              font-weight: 800; 
              font-size: 11px; 
              cursor: pointer;
            ">Réserver</button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-hotel-${hotel.id}`);
        if (btn) {
          btn.addEventListener('click', () => {
            setSelectedHotel(hotel);
          });
        }
      });
    });

    // Add Spot Markers (Sunset Orange Pins)
    spots.forEach((spot) => {
      const spotIcon = L.divIcon({
        className: 'custom-spot-pin',
        html: `
          <div style="
            background: #d97706; 
            color: #fff; 
            border: 2px solid #fff; 
            border-radius: 20px; 
            padding: 3px 8px; 
            font-size: 10px; 
            font-weight: 800; 
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            white-space: nowrap;
          ">
            <span>📍 ${spot.name}</span>
          </div>
        `,
        iconSize: [100, 24],
        iconAnchor: [50, 12]
      });

      const marker = L.marker([spot.coordinates.lat, spot.coordinates.lng], { icon: spotIcon }).addTo(map);

      marker.bindPopup(`
        <div style="font-family: system-ui, sans-serif; width: 190px;">
          <div style="overflow: hidden; border-radius: 8px; margin-bottom: 4px; height: 85px;">
            <img src="${spot.image}" class="animate-kenburns-reverse" style="width: 100%; height: 100%; object-fit: cover;" />
          </div>
          <h5 style="margin: 0; font-size: 13px; font-weight: 800; color: #d97706;">${spot.name}</h5>
          <p style="margin: 2px 0; font-size: 10px; color: #475569;">${spot.category} • ${spot.distanceFromCenter}</p>
          <p style="margin: 4px 0 0 0; font-size: 11px; color: #1e293b; line-clamp: 2;">${spot.tips}</p>
        </div>
      `);
    });

  }, [hotels, spots, formatPrice, setSelectedHotel]);

  return (
    <div className="bg-white rounded-3xl p-4 border border-emerald-900/10 shadow-xl my-8">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <span>🗺️ Carte Interactive de Majunga</span>
            <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              Hôtels & Spots
            </span>
          </h3>
          <p className="text-xs text-slate-500">
            Explorez la localisation exacte de chaque hôtel et lieu touristique incontournable de Majunga.
          </p>
        </div>
      </div>

      <div 
        ref={mapContainerRef} 
        className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 z-10"
      />
    </div>
  );
};
