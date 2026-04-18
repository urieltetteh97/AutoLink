import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ServiceCard from './components/ServiceCard';
import MapView from './components/MapContainer';
import DetailsView from './components/DetailsView';
import BookingModal from './components/BookingModal';
import { MOCK_SERVICE_CENTERS } from './data';
import { ServiceCenter } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Map as MapIcon, SlidersHorizontal, Car } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('');
  const [selectedCenter, setSelectedCenter] = useState<ServiceCenter | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [bookingCenter, setBookingCenter] = useState<ServiceCenter | null>(null);

  const filteredCenters = useMemo(() => {
    return MOCK_SERVICE_CENTERS.filter(center => {
      const matchQuery = center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        center.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchVehicle = vehicleFilter === '' || center.specialties.includes(vehicleFilter) || 
                          center.specialties.some(s => vehicleFilter.includes(s));
      return matchQuery && matchVehicle;
    });
  }, [searchQuery, vehicleFilter]);

  const handleSearch = (query: string, vehicle: string) => {
    setSearchQuery(query);
    setVehicleFilter(vehicle);
    setSelectedCenter(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <AnimatePresence mode="wait">
        {!selectedCenter ? (
          <motion.main 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1"
          >
            {/* Hero Section */}
            <section className="relative h-[460px] w-full overflow-hidden bg-bg-dark">
              <div className="absolute inset-0 opacity-20">
                <img 
                  src="https://picsum.photos/seed/garage/1920/1080?blur=4" 
                  alt="" 
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-bg-dark" />
              </div>
              <div className="relative flex h-full flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6 text-4xl font-black text-text-primary md:text-7xl tracking-tighter leading-none"
                >
                  PREMIUM CARE FOR <span className="text-accent-blue">ELITE</span> VEHICLES
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="max-w-2xl text-lg text-text-secondary leading-relaxed"
                >
                  Connect with master mechanics and factory-authorized dealerships specialized in luxury and performance automotive engineering.
                </motion.p>
              </div>
            </section>

            <SearchBar onSearch={handleSearch} />

            <div className="container mx-auto px-8 py-16">
              <div className="mb-10 flex items-end justify-between border-b border-border-dark pb-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-text-primary uppercase tracking-tight">
                    {searchQuery || vehicleFilter ? 'Search Results' : 'Recommended Centers'}
                  </h2>
                  <p className="text-sm font-medium text-text-secondary mt-1">Found {filteredCenters.length} verified service providers</p>
                </div>
                
                <div className="flex bg-card-dark rounded-lg border border-border-dark p-1 shadow-2xl">
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-all ${viewMode === 'list' ? 'bg-accent-blue text-white shadow-lg' : 'text-text-secondary hover:text-text-primary'}`}
                  >
                    <LayoutGrid size={14} />
                    List
                  </button>
                  <button 
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-all ${viewMode === 'map' ? 'bg-accent-blue text-white shadow-lg' : 'text-text-secondary hover:text-text-primary'}`}
                  >
                    <MapIcon size={14} />
                    Map
                  </button>
                </div>
              </div>

              {viewMode === 'list' ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredCenters.map(center => (
                    <ServiceCard 
                      key={center.id} 
                      center={center} 
                      onClick={setSelectedCenter} 
                    />
                  ))}
                  {filteredCenters.length === 0 && (
                    <div className="col-span-full py-32 text-center border-2 border-dashed border-border-dark rounded-3xl">
                      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-card-dark text-text-secondary border border-border-dark">
                        <SlidersHorizontal size={40} />
                      </div>
                      <h3 className="mt-6 text-2xl font-bold text-text-primary tracking-tight">Access Restricted: No Matches</h3>
                      <p className="text-text-secondary max-w-md mx-auto mt-2">Try refined search parameters for better compatibility with our premium network.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-[700px] w-full rounded-2xl overflow-hidden border border-border-dark shadow-2xl relative grayscale-[0.2] contrast-[1.1]">
                  <MapView centers={filteredCenters} />
                </div>
              )}
            </div>
          </motion.main>
        ) : (
          <DetailsView 
            key="details"
            center={selectedCenter} 
            onBack={() => setSelectedCenter(null)}
            onBook={() => setBookingCenter(selectedCenter)}
          />
        )}
      </AnimatePresence>

      <BookingModal 
        center={bookingCenter} 
        onClose={() => setBookingCenter(null)} 
      />

      <footer className="mt-auto border-t border-border-dark bg-[#0a0a0a] py-20">
        <div className="container mx-auto px-8">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="col-span-2">
              <div className="mb-6 flex items-center gap-2">
                <div className="rounded-lg bg-accent-blue p-2 text-white">
                  <Car size={20} />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-accent-blue uppercase">AUTOLINK</span>
              </div>
              <p className="max-w-xs text-sm text-text-secondary leading-relaxed">
                Connect with the industry's most prestigious automotive centers. Precision, excellence, and elite service for those who demand the best.
              </p>
            </div>
            <div>
              <h4 className="mb-6 text-[10px] font-bold uppercase tracking-widest text-text-secondary">Network</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-wider text-text-secondary/70">
                <li><a href="#" className="hover:text-accent-blue transition-colors">Master Mechanics</a></li>
                <li><a href="#" className="hover:text-accent-blue transition-colors">Bespoke Dealers</a></li>
                <li><a href="#" className="hover:text-accent-blue transition-colors">On-Site Logistics</a></li>
                <li><a href="#" className="hover:text-accent-blue transition-colors">Concierge Care</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-6 text-[10px] font-bold uppercase tracking-widest text-text-secondary">Philosophy</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-wider text-text-secondary/70">
                <li><a href="#" className="hover:text-accent-blue transition-colors">The Standard</a></li>
                <li><a href="#" className="hover:text-accent-blue transition-colors">Our Network</a></li>
                <li><a href="#" className="hover:text-accent-blue transition-colors">Legal Framework</a></li>
                <li><a href="#" className="hover:text-accent-blue transition-colors">Privacy Charter</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-20 border-t border-border-dark pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-text-secondary/30">
            <div>&copy; {new Date().getFullYear()} AUTOLINK LUXURY NETWORK</div>
            <div className="mt-4 md:mt-0 flex gap-8">
              <a href="#" className="hover:text-text-secondary transition-colors">Instagram</a>
              <a href="#" className="hover:text-text-secondary transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-text-secondary transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
