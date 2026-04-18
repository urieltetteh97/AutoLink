import { ServiceCenter } from './types';

export const MOCK_SERVICE_CENTERS: ServiceCenter[] = [
  {
    id: '1',
    name: 'Precision Motors',
    type: 'mechanic',
    address: '123 Automotive Way, Springfield, IL',
    phone: '(555) 123-4567',
    email: 'info@precisionmotors.com',
    website: 'https://precisionmotors.com',
    rating: 4.8,
    reviewCount: 156,
    specialties: ['Toyota', 'Honda', 'Lexus'],
    location: { lat: 39.7817, lng: -89.6501 },
    image: 'https://picsum.photos/seed/mechanic1/800/600',
    reviews: [
      { id: 'r1', userName: 'John Doe', rating: 5, comment: 'Excellent service, very professional.', date: '2023-10-15' },
      { id: 'r2', userName: 'Jane Smith', rating: 4, comment: 'Fair pricing and honest mechanics.', date: '2023-11-02' }
    ]
  },
  {
    id: '2',
    name: 'Elite BMW Dealership',
    type: 'dealer',
    address: '456 Luxury Blvd, Springfield, IL',
    phone: '(555) 987-6543',
    email: 'sales@elitebmw.com',
    website: 'https://elitebmw.com',
    rating: 4.5,
    reviewCount: 204,
    specialties: ['BMW', 'Mini'],
    location: { lat: 39.7900, lng: -89.6400 },
    image: 'https://picsum.photos/seed/dealer1/800/600',
    reviews: [
      { id: 'r3', userName: 'Mike Wilson', rating: 5, comment: 'Best dealership experience I have ever had.', date: '2023-09-20' }
    ]
  },
  {
    id: '3',
    name: 'Urban Fix Mechanics',
    type: 'mechanic',
    address: '789 City Center Dr, Springfield, IL',
    phone: '(555) 444-5555',
    email: 'service@urbanfix.com',
    website: 'https://urbanfix.com',
    rating: 4.2,
    reviewCount: 89,
    specialties: ['Ford', 'Chevrolet', 'Dodge'],
    location: { lat: 39.8000, lng: -89.6600 },
    image: 'https://picsum.photos/seed/mechanic2/800/600',
    reviews: [
      { id: 'r4', userName: 'Sarah Connor', rating: 4, comment: 'Fast turnaround time.', date: '2023-12-05' }
    ]
  },
  {
    id: '4',
    name: 'Westside Honda',
    type: 'dealer',
    address: '321 West Ave, Springfield, IL',
    phone: '(555) 222-3333',
    email: 'contact@westsidehonda.com',
    website: 'https://westsidehonda.com',
    rating: 4.7,
    reviewCount: 312,
    specialties: ['Honda'],
    location: { lat: 39.7700, lng: -89.6700 },
    image: 'https://picsum.photos/seed/dealer2/800/600',
    reviews: [
      { id: 'r5', userName: 'David Attenborough', rating: 5, comment: 'Great inventory and helpful staff.', date: '2024-01-10' }
    ]
  }
];

export const VEHICLE_MODELS = [
  'Toyota Camry', 'Toyota Corolla', 'Honda Civic', 'Honda Accord', 
  'BMW 3 Series', 'BMW X5', 'Ford F-150', 'Ford Mustang', 
  'Chevrolet Silverado', 'Tesla Model 3'
];
