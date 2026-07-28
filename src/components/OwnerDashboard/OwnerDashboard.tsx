import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Calendar, DollarSign, Users, Star, Bed, Check, X, MessageSquare, Plus, RefreshCw, ChevronRight, TrendingUp } from 'lucide-react';
import { Room } from '../../types';

export const OwnerDashboard: React.FC = () => {
  const {
    hotels,
    bookings,
    reviews,
    selectedOwnerHotelId,
    setSelectedOwnerHotelId,
    updateRoomAvailability,
    updateRoomPrice,
    addHotelRoom,
    addReviewReply,
    updateBookingStatus,
    formatPrice,
    currency
  } = useApp();

  const [activeTab, setActiveTab] = useState<'kpis' | 'availability' | 'bookings' | 'reviews' | 'rooms'>('kpis');
  
  // Room form modal state
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomType, setNewRoomType] = useState<'standard' | 'deluxe' | 'suite' | 'bungalow' | 'family'>('deluxe');
  const [newRoomPrice, setNewRoomPrice] = useState(250000);
  const [newRoomCapacity, setNewRoomCapacity] = useState(2);
  const [newRoomUnits, setNewRoomUnits] = useState(5);

  // Review reply state
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const currentHotel = hotels.find(h => h.id === selectedOwnerHotelId) || hotels[0];
  const hotelBookings = bookings.filter(b => b.hotelId === currentHotel.id);
  const hotelReviews = reviews.filter(r => r.hotelId === currentHotel.id);

  // Stats calculation
  const totalRevenueMGA = hotelBookings
    .filter(b => b.bookingStatus !== 'cancelled')
    .reduce((sum, b) => sum + b.totalPriceMGA, 0);

  const totalCapacity = currentHotel.rooms.reduce((sum, r) => sum + r.totalUnits, 0);
  const totalAvailable = currentHotel.rooms.reduce((sum, r) => sum + r.availableUnits, 0);
  const occupancyRate = totalCapacity > 0 ? Math.round(((totalCapacity - totalAvailable) / totalCapacity) * 100) : 0;

  const handleAddRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;

    addHotelRoom(currentHotel.id, {
      name: newRoomName,
      type: newRoomType,
      description: `Magnifique ${newRoomName} climatisée avec vue et confort supérieur.`,
      priceMGA: Number(newRoomPrice),
      capacity: Number(newRoomCapacity),
      sizeSqm: 32,
      bedType: '1 Lit King Size',
      amenities: ['Climatisation', 'Wi-Fi', 'TV Satellite'],
      images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'],
      totalUnits: Number(newRoomUnits),
      availableUnits: Number(newRoomUnits)
    });

    setNewRoomName('');
    setShowAddRoom(false);
  };

  const handleReplySubmit = (reviewId: string) => {
    if (!replyText.trim()) return;
    addReviewReply(reviewId, replyText);
    setReplyText('');
    setReplyingReviewId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* OWNER DASHBOARD HEADER BAR */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 text-white p-6 rounded-3xl border border-amber-400/30 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-emerald-950 text-xs font-black mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Tableau de Bord Propriétaire & Admin</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Gestion Établissement</h1>
          <p className="text-emerald-200 text-xs sm:text-sm">Gérez vos disponibilités en temps réel, réservations directes et avis clients.</p>
        </div>

        {/* HOTEL SELECTOR DROPDOWN */}
        <div className="bg-emerald-900/90 p-2 rounded-2xl border border-emerald-700/60 w-full md:w-auto">
          <label className="block text-[10px] uppercase font-bold text-amber-300 mb-1">Établissement géré:</label>
          <select
            value={selectedOwnerHotelId}
            onChange={(e) => setSelectedOwnerHotelId(e.target.value)}
            className="w-full bg-emerald-950 text-white font-bold text-sm p-2 rounded-xl focus:outline-none cursor-pointer border border-emerald-800"
          >
            {hotels.map(h => (
              <option key={h.id} value={h.id}>
                {h.name} ({h.district})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI METRICS OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Taux d'occupation</span>
            <div className="text-2xl font-black text-emerald-950 mt-1">{occupancyRate}%</div>
            <p className="text-[11px] text-slate-500 font-medium">{totalCapacity - totalAvailable} / {totalCapacity} chambres occupées</p>
          </div>
          <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Revenu Total</span>
            <div className="text-xl font-black text-emerald-950 mt-1">{formatPrice(totalRevenueMGA)}</div>
            <p className="text-[11px] text-slate-500 font-medium">{hotelBookings.length} réservations enregistrées</p>
          </div>
          <div className="p-3 bg-amber-100 text-amber-800 rounded-2xl">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Réservations Actives</span>
            <div className="text-2xl font-black text-emerald-950 mt-1">
              {hotelBookings.filter(b => b.bookingStatus === 'confirmed').length}
            </div>
            <p className="text-[11px] text-emerald-600 font-medium">Confirmées & Payées</p>
          </div>
          <div className="p-3 bg-teal-100 text-teal-800 rounded-2xl">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Note Clients</span>
            <div className="text-2xl font-black text-amber-500 mt-1 flex items-center gap-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span>4.9</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">{hotelReviews.length} avis reçus</p>
          </div>
          <div className="p-3 bg-orange-100 text-orange-800 rounded-2xl">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* DASHBOARD TABS NAVIGATION */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 flex items-center overflow-x-auto no-scrollbar gap-2 shadow-sm">
        {[
          { id: 'kpis', label: '📊 Vue d\'ensemble' },
          { id: 'availability', label: '📅 Disponibilités en temps réel' },
          { id: 'bookings', label: '🛎️ Réservations' },
          { id: 'reviews', label: '💬 Avis Clients & Réponses' },
          { id: 'rooms', label: '🛏️ Chambres & Tarifs' }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs transition-all whitespace-nowrap flex-shrink-0 min-h-[40px] ${
              activeTab === t.id
                ? 'bg-emerald-800 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT 1: AVAILABILITY MANAGEMENT (Real-time Stock Control) */}
      {activeTab === 'availability' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Gestion Directe des Disponibilités</h3>
            <p className="text-xs text-slate-500">
              Ajustez instantanément le nombre de chambres disponibles à la réservation pour les touristes.
            </p>
          </div>

          <div className="space-y-4">
            {currentHotel.rooms.map((room) => (
              <div key={room.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-sm text-slate-900">{room.name} ({room.type})</div>
                  <div className="text-xs text-slate-500">Total dans l'établissement: {room.totalUnits} unités</div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-700">Disponibles actuellement:</span>
                  <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-1">
                    <button
                      onClick={() => updateRoomAvailability(currentHotel.id, room.id, Math.max(0, room.availableUnits - 1))}
                      className="w-8 h-8 bg-slate-100 hover:bg-slate-200 font-black rounded-lg text-slate-800"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-black text-sm text-emerald-900">
                      {room.availableUnits}
                    </span>
                    <button
                      onClick={() => updateRoomAvailability(currentHotel.id, room.id, Math.min(room.totalUnits, room.availableUnits + 1))}
                      className="w-8 h-8 bg-slate-100 hover:bg-slate-200 font-black rounded-lg text-slate-800"
                    >
                      +
                    </button>
                  </div>

                  <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full ${
                    room.availableUnits > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {room.availableUnits > 0 ? 'En vente' : 'Complet'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: BOOKINGS LIST */}
      {activeTab === 'bookings' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Liste des Réservations Client</h3>
              <p className="text-xs text-slate-500">Toutes les réservations effectuées sur {currentHotel.name}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3 rounded-l-xl">Réf & Date</th>
                  <th className="p-3">Client</th>
                  <th className="p-3">Chambre</th>
                  <th className="p-3">Dates Séjour</th>
                  <th className="p-3">Paiement</th>
                  <th className="p-3">Total MGA</th>
                  <th className="p-3 rounded-r-xl">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {hotelBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/80">
                    <td className="p-3">
                      <div className="font-extrabold text-emerald-950">{b.reference}</div>
                      <div className="text-[10px] text-slate-400">{b.createdAt}</div>
                    </td>
                    <td className="p-3">
                      <div className="font-bold">{b.guestName}</div>
                      <div className="text-[10px] text-slate-500">{b.guestPhone}</div>
                    </td>
                    <td className="p-3 font-semibold">{b.roomName}</td>
                    <td className="p-3">{b.checkIn} → {b.checkOut} ({b.nights}n)</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-md font-extrabold text-[10px] bg-emerald-100 text-emerald-800 uppercase">
                        {b.paymentMethod} • PAYÉ
                      </span>
                    </td>
                    <td className="p-3 font-black text-emerald-900">{formatPrice(b.totalPriceMGA)}</td>
                    <td className="p-3">
                      {b.bookingStatus === 'confirmed' && (
                        <button
                          onClick={() => updateBookingStatus(b.id, 'checked_in')}
                          className="px-2.5 py-1 bg-teal-600 text-white font-bold text-[11px] rounded-lg hover:bg-teal-700"
                        >
                          Check-in Client
                        </button>
                      )}
                      {b.bookingStatus === 'checked_in' && (
                        <span className="text-emerald-700 font-extrabold">En Séjour</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: REVIEWS MODERATION & OWNER REPLIES */}
      {activeTab === 'reviews' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Avis Clients & Modération</h3>
            <p className="text-xs text-slate-500">Répondez directement aux commentaires laissés par vos clients.</p>
          </div>

          <div className="space-y-4">
            {hotelReviews.map((rev) => (
              <div key={rev.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-sm text-slate-900">{rev.userName}</div>
                    <div className="text-xs text-slate-400">{rev.date}</div>
                  </div>
                  <div className="flex items-center gap-1 font-black text-amber-500 text-xs">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{rev.rating}/5</span>
                  </div>
                </div>

                <p className="text-xs text-slate-700 italic">"{rev.comment}"</p>

                {rev.ownerReply ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs">
                    <span className="font-bold text-emerald-900">Votre réponse ({rev.ownerReply.date}):</span>
                    <p className="text-emerald-800 mt-0.5">"{rev.ownerReply.comment}"</p>
                  </div>
                ) : (
                  <div>
                    {replyingReviewId === rev.id ? (
                      <div className="space-y-2 mt-2">
                        <textarea
                          placeholder="Écrivez votre réponse officielle..."
                          rows={2}
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                          className="w-full p-2 bg-white border border-amber-300 rounded-xl text-xs focus:outline-none"
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => setReplyingReviewId(null)}
                            className="px-3 py-1 text-xs font-semibold text-slate-600"
                          >
                            Annuler
                          </button>
                          <button
                            onClick={() => handleReplySubmit(rev.id)}
                            className="px-3 py-1 bg-amber-500 text-emerald-950 font-extrabold text-xs rounded-xl"
                          >
                            Envoyer Réponse
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setReplyingReviewId(rev.id)}
                        className="px-3 py-1 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-lg hover:bg-emerald-200"
                      >
                        Répondre à ce client
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: ROOMS CATALOG & PRICES */}
      {(activeTab === 'rooms' || activeTab === 'kpis') && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Catalogue des Chambres & Tarifs</h3>
              <p className="text-xs text-slate-500">Ajustez les prix par nuitée et ajoutez de nouvelles catégories</p>
            </div>

            <button
              onClick={() => setShowAddRoom(true)}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-xs rounded-xl flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter une chambre</span>
            </button>
          </div>

          {/* Add Room Modal / Box */}
          {showAddRoom && (
            <form onSubmit={handleAddRoomSubmit} className="bg-amber-50/80 p-5 rounded-2xl border border-amber-300 space-y-4">
              <h4 className="font-extrabold text-xs uppercase text-amber-900">Ajouter une nouvelle catégorie de chambre</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Nom (Ex: Bungalow Ocean Sunset)"
                  required
                  value={newRoomName}
                  onChange={e => setNewRoomName(e.target.value)}
                  className="p-2.5 bg-white border border-amber-300 rounded-xl text-xs font-semibold"
                />
                <select
                  value={newRoomType}
                  onChange={e => setNewRoomType(e.target.value as any)}
                  className="p-2.5 bg-white border border-amber-300 rounded-xl text-xs font-semibold"
                >
                  <option value="standard">Standard</option>
                  <option value="deluxe">Deluxe</option>
                  <option value="suite">Suite</option>
                  <option value="bungalow">Bungalow</option>
                  <option value="family">Familiale</option>
                </select>
                <input
                  type="number"
                  placeholder="Prix Nuitée en MGA (Ar)"
                  required
                  value={newRoomPrice}
                  onChange={e => setNewRoomPrice(Number(e.target.value))}
                  className="p-2.5 bg-white border border-amber-300 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddRoom(false)}
                  className="px-3 py-1.5 text-xs font-bold text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-800 text-white font-black text-xs rounded-xl"
                >
                  Créer la Chambre
                </button>
              </div>
            </form>
          )}

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentHotel.rooms.map((room) => (
              <div key={room.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">{room.name}</h4>
                    <p className="text-xs text-slate-500">{room.bedType} • {room.capacity} pers.</p>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    {room.type}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-600">Tarif par nuitée:</span>
                  <input
                    type="number"
                    value={room.priceMGA}
                    onChange={(e) => updateRoomPrice(currentHotel.id, room.id, Number(e.target.value))}
                    className="w-32 p-1.5 bg-white border border-slate-300 rounded-lg text-xs font-black text-emerald-950 focus:outline-none"
                  />
                  <span className="text-xs font-bold text-slate-500">MGA</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
