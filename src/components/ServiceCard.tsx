import React from 'react';
import { Star, MapPin, Phone, Globe, ShieldCheck, BadgeCheck } from 'lucide-react';
import { ServiceCenter } from '../types';
import { motion } from 'motion/react';

interface ServiceCardProps {
  center: ServiceCenter;
  onClick: (center: ServiceCenter) => void;
  key?: React.Key;
}

export default function ServiceCard({ center, onClick }: ServiceCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4, backgroundColor: '#252525', borderColor: '#3b82f6' }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border-dark bg-card-dark shadow-2xl transition-all cursor-pointer"
      onClick={() => onClick(center)}
    >
      <div className="aspect-video w-full overflow-hidden">
        <img 
          src={center.image} 
          alt={center.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {center.type === 'dealer' ? (
            <span className="flex items-center gap-1 rounded-md bg-accent-blue/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg backdrop-blur-sm">
              <BadgeCheck size={12} />
              Dealer
            </span>
          ) : (
            <span className="flex items-center gap-1 rounded-md bg-emerald-600/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg backdrop-blur-sm">
              <ShieldCheck size={12} />
              Mechanic
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-base font-bold text-text-primary group-hover:text-accent-blue transition-colors">
            {center.name}
          </h3>
          <div className="flex items-center gap-1 rounded-lg bg-bg-dark px-2 py-1">
            <Star size={14} className="fill-star-gold text-star-gold" />
            <span className="text-xs font-bold text-text-primary">{center.rating}</span>
          </div>
        </div>

        <div className="mb-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <MapPin size={14} className="shrink-0" />
            <span className="truncate">{center.address}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Phone size={14} className="shrink-0" />
            <span>{center.phone}</span>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-1">
          {center.specialties.map(spec => (
            <span key={spec} className="rounded-sm bg-border-dark px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
              {spec}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border-dark">
          <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary/50">{center.reviewCount} Reviews</span>
          <button className="text-xs font-bold text-accent-blue hover:text-blue-400 transition-colors">
            Details →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
