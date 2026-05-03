export type UserRole = 'user' | 'professional' | 'admin';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'booked';

export interface Profile {
  id: string;
  role: UserRole;
  name: string | null;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string | null;
  price: number;
  professional_id: string;
  active: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  service_id: string;
  user_id: string;
  date: string;
  status: BookingStatus;
  created_at: string;
  service?: Service; // Joined data
  user_profile?: Profile; // Joined data
}
