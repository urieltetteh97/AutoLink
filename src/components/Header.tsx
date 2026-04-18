import React from 'react';
import { Car, MapPin, Search, Calendar, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full h-[70px] border-b border-border-dark bg-bg-dark/80 backdrop-blur-md">
      <div className="container mx-auto flex h-full items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-accent-blue p-2 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Car size={20} />
          </div>
          <span className="text-[22px] font-extrabold tracking-tight text-accent-blue">AUTOLINK</span>
        </div>
        
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#" className="flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent-blue transition-colors">
            <Search size={16} />
            Find Services
          </a>
          <a href="#" className="flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent-blue transition-colors">
            <Calendar size={16} />
            My Bookings
          </a>
          <a href="#" className="flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent-blue transition-colors">
            <MapPin size={16} />
            Map View
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center rounded-lg bg-card-dark border border-border-dark p-2 text-text-secondary hover:text-text-primary transition-colors">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
