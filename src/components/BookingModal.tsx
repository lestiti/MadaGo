import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle, ShieldCheck, Phone, CreditCard, QrCode, Lock, Printer, Download, Sparkles, Building, ArrowRight } from 'lucide-react';
import { PaymentMethod, Booking } from '../types';
import confetti from 'canvas-confetti';

export const BookingModal: React.FC = () => {
  const { bookingModalData, setBookingModalData, createBooking, formatPrice, filters } = useApp();

  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'confirmed'>('details');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('+261 ');
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mvola');
  const [mobilePhone, setMobilePhone] = useState('034 00 000 00');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  if (!bookingModalData) return null;

  const { hotel, room } = bookingModalData;

  // Calculate nights
  const checkInDate = new Date(filters.checkIn);
  const checkOutDate = new Date(filters.checkOut);
  const diffTime = Math.max(86400000, checkOutDate.getTime() - checkInDate.getTime());
  const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const roomSubtotalMGA = room.priceMGA * nights;
  const touristTaxMGA = 2000 * nights; // 2000 Ar per night
  const totalMGA = roomSubtotalMGA + touristTaxMGA;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setStep('payment');
  };

  const handleProcessPayment = () => {
    setStep('processing');

    setTimeout(() => {
      // Trigger Confetti Celebration
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      const newBooking = createBooking({
        hotelId: hotel.id,
        hotelName: hotel.name,
        roomId: room.id,
        roomName: room.name,
        guestName,
        guestEmail,
        guestPhone,
        checkIn: filters.checkIn,
        checkOut: filters.checkOut,
        nights,
        guestsCount: filters.guests,
        totalPriceMGA: totalMGA,
        paymentMethod,
        specialRequests
      });

      setConfirmedBooking(newBooking);
      setStep('confirmed');
    }, 2500);
  };

  const handleClose = () => {
    setBookingModalData(null);
    setStep('details');
    setConfirmedBooking(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-900/10 flex flex-col relative my-auto">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-emerald-950 text-emerald-50 flex items-center justify-between border-b border-emerald-800">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-amber-400">
              Réservation sécurisée en direct
            </span>
            <h3 className="text-lg font-black">{hotel.name}</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-2 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* STEP 1: GUEST DETAILS FORM */}
          {step === 'details' && (
            <form onSubmit={handleNextToPayment} className="space-y-6">
              
              {/* Selected Room Summary Box */}
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-sm text-emerald-950">{room.name}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {filters.checkIn} au {filters.checkOut} • {nights} nuit{nights > 1 ? 's' : ''} • {filters.guests} pers.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Total séjour:</div>
                  <div className="text-base font-black text-emerald-950">{formatPrice(totalMGA)}</div>
                </div>
              </div>

              {/* Guest Form Inputs */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
                  Coordonnées du voyageur principal
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nom complet *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Rakoto Jean Marc"
                    value={guestName}
                    onChange={e => setGuestName(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Adresse Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="votre.email@domaine.com"
                      value={guestEmail}
                      onChange={e => setGuestEmail(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Numéro Téléphone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+261 34 00 000 00"
                      value={guestPhone}
                      onChange={e => setGuestPhone(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Demandes particulières (Optionnel)</label>
                  <textarea
                    rows={2}
                    placeholder="Lit bébé, transfert aéroport, heure d'arrivée..."
                    value={specialRequests}
                    onChange={e => setSpecialRequests(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-emerald-950 font-black text-xs sm:text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all active:scale-95"
                >
                  <span>Procéder au Paiement</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT METHOD SELECTION */}
          {step === 'payment' && (
            <div className="space-y-6">
              
              {/* Total Price Recap */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl flex justify-between items-center shadow-md">
                <div>
                  <span className="text-xs text-amber-300 font-bold uppercase">Acompte / Total à régler</span>
                  <div className="text-2xl font-black">{formatPrice(totalMGA)}</div>
                </div>
                <div className="text-right text-[11px] text-slate-400">
                  <div>Chambre: {formatPrice(roomSubtotalMGA)}</div>
                  <div>Taxe de séjour: {formatPrice(touristTaxMGA)}</div>
                </div>
              </div>

              {/* Payment Methods Tabs */}
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800">
                  Choisissez votre mode de paiement sécurisé
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'mvola', name: 'Mvola', color: 'bg-yellow-500 text-emerald-950' },
                    { id: 'orange_money', name: 'Orange Money', color: 'bg-orange-500 text-white' },
                    { id: 'airtel_money', name: 'Airtel Money', color: 'bg-red-600 text-white' },
                    { id: 'card', name: 'CB / Visa', color: 'bg-slate-800 text-white' }
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as PaymentMethod)}
                      className={`p-3 rounded-2xl border-2 font-black text-xs flex flex-col items-center justify-center gap-1.5 transition-all ${
                        paymentMethod === pm.id 
                          ? 'border-amber-500 bg-amber-50 shadow-md scale-105' 
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black ${pm.color}`}>
                        {pm.name}
                      </span>
                      <span className="text-[10px] font-medium text-slate-500">
                        {pm.id === 'card' ? 'Visa/Master' : 'Mobile Money'}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Mobile Money Details or Card Simulator */}
                {paymentMethod !== 'card' ? (
                  <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 space-y-3 mt-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
                      <Phone className="w-4 h-4 text-amber-600" />
                      <span>Numéro Mobile Money pour la validation</span>
                    </div>

                    <input
                      type="text"
                      value={mobilePhone}
                      onChange={e => setMobilePhone(e.target.value)}
                      className="w-full p-3 bg-white border border-amber-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-none"
                    />

                    <p className="text-[11px] text-slate-600 leading-normal">
                      Une notification Push d'autorisation de transfert de <strong className="text-emerald-900">{formatPrice(totalMGA)}</strong> sera envoyée sur votre téléphone. Entrez votre code secret Mobile Money pour valider.
                    </p>
                  </div>
                ) : (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 mt-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <CreditCard className="w-4 h-4 text-emerald-700" />
                      <span>Saisie Carte Bancaire (Visa / Mastercard)</span>
                    </div>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input type="text" placeholder="MM/AA" className="p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono" />
                      <input type="text" placeholder="CVC" className="p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono" />
                    </div>
                  </div>
                )}
              </div>

              {/* Security Shield Disclaimer */}
              <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Paiement 100% crypté et protégé par la garantie MajungaStays.</span>
              </div>

              {/* Actions */}
              <div className="pt-2 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
                >
                  Retour
                </button>
                <button
                  type="button"
                  onClick={handleProcessPayment}
                  className="px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-black text-xs sm:text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all active:scale-95"
                >
                  <Lock className="w-4 h-4 text-amber-300" />
                  <span>Confirmer & Payer ({formatPrice(totalMGA)})</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PROCESSING ANIMATION */}
          {step === 'processing' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 border-4 border-amber-400 border-t-emerald-800 rounded-full animate-spin mx-auto" />
              <h4 className="text-lg font-bold text-slate-900">Traitement sécurisé du paiement...</h4>
              <p className="text-xs text-slate-500">Validation en direct avec l'établissement à Majunga</p>
            </div>
          )}

          {/* STEP 4: CONFIRMED VOUCHER */}
          {step === 'confirmed' && confirmedBooking && (
            <div className="space-y-6 text-center">
              
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                  Réservation Confirmée !
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Voucher N° {confirmedBooking.reference}</h3>
                <p className="text-xs text-slate-500 mt-1">Un e-mail de confirmation à été transmis à {confirmedBooking.guestEmail}</p>
              </div>

              {/* Voucher Box */}
              <div className="bg-slate-50 p-5 rounded-2xl border-2 border-dashed border-slate-300 text-left space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b pb-2">
                  <span className="font-bold text-slate-500">Établissement:</span>
                  <span className="font-extrabold text-emerald-950">{confirmedBooking.hotelName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-bold text-slate-500">Chambre:</span>
                  <span className="font-extrabold text-slate-900">{confirmedBooking.roomName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-bold text-slate-500">Client:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.guestName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-bold text-slate-500">Dates:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.checkIn} au {confirmedBooking.checkOut} ({confirmedBooking.nights} nuitées)</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="font-bold text-slate-500">Statut Règlement:</span>
                  <span className="font-black text-emerald-700 uppercase">PAYÉ VIA {confirmedBooking.paymentMethod.toUpperCase()}</span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-black text-slate-900">
                  <span>Montant réglé:</span>
                  <span className="text-emerald-900">{formatPrice(confirmedBooking.totalPriceMGA)}</span>
                </div>
              </div>

              {/* Voucher Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer le Voucher</span>
                </button>
                <button
                  onClick={handleClose}
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Fermer & Continuer
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
