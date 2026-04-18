export type ServiceType = 'mechanic' | 'dealer';

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ServiceCenter {
  id: string;
  name: string;
  type: ServiceType;
  address: string;
  phone: string;
  email: string;
  website: string;
  rating: number;
  reviewCount: number;
  specialties: string[]; // Car brands like "Toyota", "Honda"
  location: {
    lat: number;
    lng: number;
  };
  reviews: Review[];
  image: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  userId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  carModel: string;
  issueDescription: string;
}
