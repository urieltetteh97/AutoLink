import React from 'react';
import { ChevronLeft, MapPin, Phone, Globe, Mail, Clock, ShieldCheck, BadgeCheck, Navigation, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { ServiceCenter } from '../types';
import ReviewSection from './ReviewSection';

interface DetailsViewProps {
  center: ServiceCenter;
  onBack: () => void;
  onBook: () => void;
  key?: React.Key;
}

export default function DetailsView({ center, onBack, onBook }: DetailsViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="container mx-auto px-4 py-8"
    >
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm font-bold text-text-secondary hover:text-accent-blue transition-colors"
      >
        <ChevronLeft size={20} />
        Back to Results
      </button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="overflow-hidden rounded-2xl shadow-2xl border border-border-dark">
            <img 
              src={center.image} 
              alt={center.name} 
              className="h-[400px] w-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="rounded-2xl border border-border-dark bg-card-dark p-8 shadow-sm">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-2 flex gap-2">
                  {center.type === 'dealer' ? (
                    <span className="flex items-center gap-1 rounded-md bg-accent-blue px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                      <BadgeCheck size={12} />
                      Official Dealer
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                      <ShieldCheck size={12} />
                      Certified Mechanic
                    </span>
                  )}
                </div>
                <h1 className="text-3xl font-bold text-text-primary">{center.name}</h1>
                <p className="mt-2 text-text-secondary">{center.address}</p>
              </div>
              <div className="text-center rounded-xl bg-bg-dark border border-border-dark p-4 min-w-[100px]">
                <div className="text-3xl font-black text-accent-blue">{center.rating}</div>
                <div className="text-[10px] font-bold uppercase text-text-secondary tracking-wider">Rating</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border-dark font-medium">
              <div className="flex items-center gap-3 text-text-secondary">
                <div className="rounded-lg bg-bg-dark border border-border-dark p-2 text-accent-blue"><Phone size={20} /></div>
                <div>
                  <div className="text-[10px] uppercase text-text-secondary/50">Phone</div>
                  <div className="text-sm text-text-primary">{center.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <div className="rounded-lg bg-bg-dark border border-border-dark p-2 text-accent-blue"><Mail size={20} /></div>
                <div>
                  <div className="text-[10px] uppercase text-text-secondary/50">Email</div>
                  <div className="text-sm truncate max-w-[150px] text-text-primary">{center.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <div className="rounded-lg bg-bg-dark border border-border-dark p-2 text-accent-blue"><Globe size={20} /></div>
                <div>
                  <div className="text-[10px] uppercase text-text-secondary/50">Website</div>
                  <a href={center.website} target="_blank" rel="noopener noreferrer" className="text-sm text-accent-blue underline">Visit Site</a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-text-secondary">
                <div className="rounded-lg bg-bg-dark border border-border-dark p-2 text-accent-blue"><Clock size={20} /></div>
                <div>
                  <div className="text-[10px] uppercase text-text-secondary/50">Details</div>
                  <div className="text-sm text-text-primary">08:00 AM - 06:00 PM</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button 
                onClick={onBook}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-accent-blue py-4 font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:bg-blue-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar size={18} />
                Book Appointment
              </button>
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${center.location.lat},${center.location.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-border-dark bg-bg-dark py-4 font-bold text-text-primary hover:bg-card-dark transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Navigation size={18} />
                Get Directions
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border-dark bg-card-dark p-8 shadow-sm">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-text-secondary">Supported Car Brands</h3>
            <div className="flex flex-wrap gap-2">
              {center.specialties.map(brand => (
                <span key={brand} className="rounded-md bg-bg-dark border border-border-dark px-4 py-2 font-bold text-text-primary text-xs">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="h-[400px] overflow-hidden rounded-2xl border border-border-dark shadow-lg lg:h-full lg:max-h-[600px]">
            <div className="h-full w-full bg-bg-dark flex items-center justify-center italic text-text-secondary/30">
               <MapPin size={48} className="animate-bounce text-accent-blue" />
            </div>
          </div>
          
          <ReviewSection center={center} />
        </div>
      </div>
    </motion.div>
  );
}
