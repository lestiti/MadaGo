import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Star, MapPin, Users, Sparkles, Plus, CornerDownRight } from 'lucide-react';
import { Room } from '../types';

export const HotelDetailModal: React.FC = () => {
  const { selectedHotel, setSelectedHotel, setBookingModalData, formatPrice, reviews, addReview } = useApp();
  const [activeImg, setActiveImg] = useState<string | null>(null);
  const [showAddReview, setShowAddReview] = useState(false);

  // Review Form state
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  if (!selectedHotel) return null;

  const currentMainImg = activeImg || selectedHotel.mainImage;

  const hotelReviews = reviews.filter(r => r.hotelId === selectedHotel.id);
  const avgRating = hotelReviews.length > 0
    ? (hotelReviews.reduce((sum, r) => sum + r.rating, 0) / hotelReviews.length).toFixed(1)
    : (selectedHotel.starRating + 0.8).toFixed(1);

  const handleSelectRoom = (room: Room) => {
    setBookingModalData({ hotel: selectedHotel, room });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;

    addReview({
      hotelId: selectedHotel.id,
      userName: revName,
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      rating: revRating,
      comment: revComment,
      categories: {
        cleanliness: revRating,
        location: 5,
        service: revRating,
        value: revRating
      }
    });

    setRevName('');
    setRevComment('');
    setShowAddReview(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-900/10 flex flex-col relative my-auto">
        
        {/* Sticky Close Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-amber-600 bg-amber-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              {selectedHotel.district}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">{selectedHotel.name}</h2>
          </div>
          <button
            onClick={() => {
              setSelectedHotel(null);
              setActiveImg(null);
            }}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Main Gallery Section with Living Video Motion */}
          <div className="space-y-3">
            <div className="kb-frame relative h-72 sm:h-96 rounded-2xl bg-slate-900 shadow-inner group/modalImg">
              <img
                key={currentMainImg}
                src={currentMainImg}
                alt={selectedHotel.name}
                decoding="async"
                className="w-full h-full object-cover kb kb--a"
              />

              {/* Shimmer Light Reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-200/20 to-transparent pointer-events-none animate-wave-glimmer" />

              {/* Live Streaming Badge */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-amber-300 px-3 py-1 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 border border-amber-400/40 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-live-pulse" />
                <span>CAMÉRA TEMPS RÉEL</span>
              </div>

              <div className="absolute bottom-4 left-4 bg-emerald-950/80 backdrop-blur-md text-amber-300 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-amber-400/30">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {selectedHotel.address}
              </div>
            </div>

            {/* Gallery Thumbnails with micro motion */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {selectedHotel.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(imgUrl)}
                  style={{ '--kb-delay': `${-(idx % 4) * 4.1}s` } as React.CSSProperties}
                  className={`kb-frame kb-frame--soft relative w-20 h-16 rounded-xl flex-shrink-0 border-2 transition-all ${
                    currentMainImg === imgUrl ? 'border-amber-500 scale-105 shadow-md ring-2 ring-amber-400/50' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt="gallery thumbnail"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover kb kb--c"
                  />
                  <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-400/90" />
                </button>
              ))}
            </div>
          </div>

          {/* Description & Amenities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">À propos de cet établissement</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {selectedHotel.description}
              </p>

              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center gap-3 text-emerald-900 text-xs font-semibold">
                <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span>Points forts: {selectedHotel.featuredSpotDistance}</span>
              </div>
            </div>

            {/* Quick Summary card */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500 font-extrabold text-lg">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                  <span>{avgRating}</span>
                  <span className="text-slate-400 text-xs font-normal">/5</span>
                </div>
                <span className="text-xs text-slate-500 font-medium">{hotelReviews.length} avis réels</span>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 block mb-2">Équipements inclus:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedHotel.amenities.map(a => (
                    <span key={a} className="text-[11px] bg-white border border-slate-200 text-slate-700 px-2 py-1 rounded-md font-medium">
                      ✓ {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ROOMS SELECTION SECTION (Real-time Availability) */}
          <div className="space-y-4 pt-6 border-t border-slate-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black text-slate-900">Chambres & Dispo en temps réel</h3>
                <p className="text-xs text-slate-500">Sélectionnez la chambre adaptée à votre séjour à Majunga</p>
              </div>
            </div>

            <div className="space-y-4">
              {selectedHotel.rooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white border-2 border-slate-200 hover:border-emerald-600 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row gap-5 items-center justify-between transition-all"
                >
                  <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
                    <div className="kb-frame relative w-full sm:w-36 h-28 rounded-xl shadow-sm bg-slate-900 flex-shrink-0">
                      <img
                        src={room.images[0]}
                        alt={room.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover kb kb--b"
                      />
                    </div>
                    <div className="space-y-1 text-center sm:text-left">
                      <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <span className="font-bold text-slate-900 text-base">{room.name}</span>
                        <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          {room.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2 max-w-md">{room.description}</p>
                      
                      <div className="flex flex-wrap gap-3 text-xs text-slate-600 font-medium pt-1 justify-center sm:justify-start">
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-400" /> Max {room.capacity} pers.</span>
                        <span>• {room.sizeSqm} m²</span>
                        <span>• {room.bedType}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto pt-3 md:pt-0 border-t md:border-0 border-slate-100 gap-2">
                    <div className="text-left md:text-right">
                      <div className="text-lg font-black text-emerald-950">
                        {formatPrice(room.priceMGA)}
                        <span className="text-xs text-slate-400 font-normal"> / nuit</span>
                      </div>
                      <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 justify-start md:justify-end">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        {room.availableUnits > 0 ? `${room.availableUnits} libres en direct` : 'Épuisé'}
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectRoom(room)}
                      disabled={room.availableUnits <= 0}
                      className={`px-5 py-2.5 font-extrabold text-xs rounded-xl shadow-md transition-all active:scale-95 ${
                        room.availableUnits > 0
                          ? 'bg-amber-400 hover:bg-amber-500 text-emerald-950'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {room.availableUnits > 0 ? 'Réserver maintenant' : 'Complet'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* REVIEWS SECTION */}
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black text-slate-900">Avis clients & Expériences</h3>
                <p className="text-xs text-slate-500">Expériences authentiques vérifiées de touristes et vacanciers à Majunga</p>
              </div>

              <button
                onClick={() => setShowAddReview(!showAddReview)}
                className="px-3.5 py-2 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-xl hover:bg-emerald-200 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Poster un avis</span>
              </button>
            </div>

            {/* Add Review Form */}
            {showAddReview && (
              <form onSubmit={handleSubmitReview} className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-amber-900">Partagez votre avis sur cet hôtel</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Votre nom ou pseudonyme"
                    required
                    value={revName}
                    onChange={e => setRevName(e.target.value)}
                    className="p-2.5 bg-white border border-amber-300 rounded-xl text-xs font-medium focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">Note:</span>
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRevRating(star)}
                        className={`text-lg ${star <= revRating ? 'text-amber-400' : 'text-slate-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  placeholder="Racontez votre séjour à Majunga..."
                  required
                  rows={3}
                  value={revComment}
                  onChange={e => setRevComment(e.target.value)}
                  className="w-full p-2.5 bg-white border border-amber-300 rounded-xl text-xs font-medium focus:outline-none"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddReview(false)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs rounded-xl shadow-sm"
                  >
                    Publier mon avis
                  </button>
                </div>
              </form>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {hotelReviews.map((rev) => (
                <div key={rev.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2.5">
                      <div className="kb-frame kb-frame--soft relative w-8 h-8 rounded-full flex-shrink-0 bg-slate-200">
                        <img
                          src={rev.userAvatar}
                          alt={rev.userName}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover kb kb--c"
                          style={{ '--kb-duration': '30s' } as React.CSSProperties}
                        />
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900">{rev.userName}</div>
                        <div className="text-[10px] text-slate-400">{rev.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      <span>{rev.rating}/5</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-normal">
                    "{rev.comment}"
                  </p>

                  {/* Owner Reply if exists */}
                  {rev.ownerReply && (
                    <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl mt-2 ml-4 flex items-start gap-2">
                      <CornerDownRight className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[10px] font-bold text-emerald-900 uppercase">
                          Réponse du propriétaire • {rev.ownerReply.date}
                        </div>
                        <p className="text-xs text-emerald-800 italic mt-0.5">
                          "{rev.ownerReply.comment}"
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
