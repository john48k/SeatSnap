export type LocationType = 'library' | 'study_hub' | 'cafeteria';
export type SeatStatus = 'available' | 'almost_full' | 'full';
export type UserRole = 'student' | 'staff';

export interface Location {
  id: string;
  name: string;
  type: LocationType;
  imageUrl: string;
  overallStatus: SeatStatus;
  totalSeats: number;
  availableSeats: number;
}

export interface Zone {
  id: string;
  locationId: string;
  name: string;
  totalSeats: number;
  availableSeats: number;
  status: SeatStatus;
  lastUpdated: string;
}

export interface AppNotification {
  id: string;
  zoneId: string;
  locationId: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface User {
  isPro: boolean;
  role: UserRole;
  name: string;
  avatarUrl: string;
}

export interface Preferences {
  darkMode: boolean;
  notificationsEnabled: boolean;
}

export interface StaffUpdate {
  id: string;
  locationName: string;
  zoneName: string;
  status: SeatStatus;
  timestamp: string;
}
