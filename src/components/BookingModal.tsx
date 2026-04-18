import React, { useState } from 'react';
import { X, Calendar, Clock, Car, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceCenter } from '../types';
import { VEHICLE_MODELS } from '../data';

interface BookingModalProps {
  center: ServiceCenter | null;
  onClose: () => void;
}

export default function BookingModal({ center, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    vehicle: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3); // Success state
  };

  if (!center) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-card-dark shadow-2xl border border-border-dark"
        >
          <div className="flex items-center justify-between border-b border-border-dark p-6">
            <h2 className="text-xl font-bold text-text-primary">Book Appointment</h2>
            <button onClick={onClose} className="rounded-full p-2 hover:bg-bg-dark text-text-secondary transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-6">
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 rounded-xl bg-bg-dark border border-border-dark p-4">
                  <img src={center.image} alt="" className="h-16 w-16 rounded-lg object-cover opacity-80" referrerPolicy="no-referrer" />
                  <div>
                    <h3 className="font-bold text-accent-blue">{center.name}</h3>
                    <p className="text-xs text-text-secondary">{center.address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Select Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                      <input 
                        type="date" 
                        className="w-full rounded-lg border border-border-dark bg-bg-dark p-3 pl-10 text-sm text-text-primary focus:ring-1 focus:ring-accent-blue focus:outline-hidden transition-all"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Select Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                      <select 
                        className="w-full rounded-lg border border-border-dark bg-bg-dark p-3 pl-10 text-sm text-text-primary focus:ring-1 focus:ring-accent-blue focus:outline-hidden appearance-none"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      >
                        <option value="">Choose Time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setStep(2)}
                  disabled={!formData.date || !formData.time}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-blue py-4 font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all hover:bg-blue-600 disabled:opacity-50 disabled:bg-border-dark"
                >
                  Continue
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Vehicle Model</label>
                  <div className="relative">
                    <Car className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                    <select 
                      required
                      className="w-full rounded-lg border border-border-dark bg-bg-dark p-3 pl-10 text-sm text-text-primary focus:ring-1 focus:ring-accent-blue focus:outline-hidden appearance-none"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
                    >
                      <option value="">Select your car</option>
                      {VEHICLE_MODELS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Issue Description</label>
                  <textarea 
                    required
                    placeholder="Briefly describe what needs to be fixed..."
                    className="h-32 w-full rounded-lg border border-border-dark bg-bg-dark p-4 text-sm text-text-primary focus:ring-1 focus:ring-accent-blue focus:outline-hidden resize-none transition-all"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 rounded-lg border border-border-dark py-4 font-bold text-text-secondary hover:bg-bg-dark transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    className="flex-3 rounded-lg bg-accent-blue py-4 font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all hover:bg-blue-600"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="mb-6 rounded-full bg-emerald-500/10 p-4 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                  <CheckCircle2 size={64} />
                </div>
                <h3 className="mb-2 text-2xl font-bold text-text-primary">Appointment Requested!</h3>
                <p className="mb-8 text-sm text-text-secondary">
                  We've sent your request to <span className="font-bold text-text-primary">{center.name}</span>. 
                  They will confirm via email shortly.
                </p>
                <button 
                  onClick={onClose}
                  className="w-full rounded-lg bg-text-primary py-4 font-bold text-bg-dark transition-all hover:bg-white"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
