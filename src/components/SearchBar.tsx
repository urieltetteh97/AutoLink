import React, { useState } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import { VEHICLE_MODELS } from '../data';

interface SearchBarProps {
  onSearch: (query: string, vehicle: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [vehicle, setVehicle] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, vehicle);
  };

  return (
    <div className="w-full max-w-4xl mx-auto -mt-8 px-4">
      <form 
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row items-center gap-2 rounded-xl bg-card-dark p-2 shadow-2xl border border-border-dark"
      >
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search mechanics, dealers..."
            className="h-12 w-full rounded-lg pl-10 pr-4 text-sm focus:outline-hidden bg-bg-dark text-text-primary focus:ring-1 focus:ring-accent-blue transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        
        <div className="h-8 w-px bg-border-dark hidden md:block" />

        <div className="relative flex-1 w-full">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
          <select
            className="h-12 w-full rounded-lg pl-10 pr-4 text-sm focus:outline-hidden bg-bg-dark text-text-primary focus:ring-1 focus:ring-accent-blue transition-all appearance-none cursor-pointer"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
          >
            <option value="">All Vehicles</option>
            {VEHICLE_MODELS.map(model => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>

        <button 
          type="submit"
          className="h-12 w-full md:w-auto px-10 rounded-lg bg-accent-blue text-white font-bold hover:bg-blue-600 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
        >
          Search
        </button>
      </form>
    </div>
  );
}
