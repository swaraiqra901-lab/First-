import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Phone, User, Mail, MessageSquare, CheckCircle, Sparkles, Copy, Check } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/salonData';
import { AppointmentRequest } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialService = 'Classic & Spa Manicures'
}) => {
  const [service, setService] = useState(initialService);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00 AM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<AppointmentRequest | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: AppointmentRequest = {
      id: `FN-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      email,
      service,
      date,
      time,
      notes,
      createdAt: new Date().toISOString()
    };

    setSubmittedRequest(newRequest);
  };

  const handleCopyCode = () => {
    if (submittedRequest) {
      navigator.clipboard.writeText(submittedRequest.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const timeSlots = [
    '09:30 AM', '10:30 AM', '11:30 AM',
    '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-stone-900 text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            id="close-booking-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-rose-300 text-xs uppercase font-bold tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>First Nails Ukiah</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold">
            {submittedRequest ? 'Appointment Requested!' : 'Book Your Visit'}
          </h3>

          <p className="text-xs text-stone-300 mt-1">
            {submittedRequest
              ? 'Your booking details have been submitted. We look forward to pampering you!'
              : 'Select your preferred date, time, and service. We will reserve your technician slot.'}
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {submittedRequest ? (
            /* Confirmation View */
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">
                  Confirmation Code
                </span>
                <div className="inline-flex items-center gap-2 bg-stone-100 border border-stone-300 px-4 py-2 rounded-xl text-lg font-mono font-bold text-stone-900">
                  <span>{submittedRequest.id}</span>
                  <button
                    onClick={handleCopyCode}
                    className="p-1 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                    title="Copy Code"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-left text-xs space-y-2.5 text-stone-700">
                <div className="flex justify-between border-b border-stone-200/80 pb-2">
                  <span className="font-semibold text-stone-500">Name:</span>
                  <span className="font-bold text-stone-900">{submittedRequest.name}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200/80 pb-2">
                  <span className="font-semibold text-stone-500">Service:</span>
                  <span className="font-bold text-stone-900">{submittedRequest.service}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200/80 pb-2">
                  <span className="font-semibold text-stone-500">Date & Time:</span>
                  <span className="font-bold text-stone-900">{submittedRequest.date} at {submittedRequest.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-stone-500">Phone:</span>
                  <span className="font-bold text-stone-900">{submittedRequest.phone}</span>
                </div>
              </div>

              <p className="text-xs text-stone-500 leading-relaxed">
                Need immediate confirmation or custom requests? Call First Nails directly at <a href={`tel:${BUSINESS_INFO.phone}`} className="font-bold text-stone-900 underline">{BUSINESS_INFO.phoneFormatted}</a>.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex-1 py-3 px-4 rounded-xl bg-stone-900 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-rose-300" />
                  <span>Call Salon to Confirm</span>
                </a>
                <button
                  onClick={() => {
                    setSubmittedRequest(null);
                    onClose();
                  }}
                  className="py-3 px-6 rounded-xl bg-stone-100 text-stone-700 font-semibold text-xs uppercase tracking-wider hover:bg-stone-200 transition-colors border border-stone-300"
                >
                  Close
                </button>
              </div>

            </div>
          ) : (
            /* Form View */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Select Service
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-800/50"
                  required
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} ({s.priceNote})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-800" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-800/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-800" />
                    <span>Time Slot</span>
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-800/50"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Name & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-800" />
                    <span>Full Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-amber-800" />
                    <span>Phone Number</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="(707) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/50"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-amber-800" />
                  <span>Email Address (Optional)</span>
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/50"
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-800" />
                  <span>Special Notes or Custom Design Requests</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="E.g., I want French tips with gold foil, or I am bringing a friend..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/50 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
                  id="submit-booking-form-btn"
                >
                  Submit Appointment Request
                </button>
              </div>

              <div className="text-center pt-2">
                <span className="text-[11px] text-stone-500">
                  Prefer to talk directly? Call us at <a href={`tel:${BUSINESS_INFO.phone}`} className="font-bold text-stone-800 underline">{BUSINESS_INFO.phoneFormatted}</a>
                </span>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
