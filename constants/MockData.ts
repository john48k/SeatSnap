import type { Location, Zone, AppNotification, StaffUpdate } from '@/store/types';

export const MOCK_LOCATIONS: Location[] = [
  {
    id: 'loc-1',
    name: 'Central Library',
    type: 'library',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=500&fit=crop',
    overallStatus: 'available',
    totalSeats: 300,
    availableSeats: 225,
  },
  {
    id: 'loc-2',
    name: 'North Campus Study Hall',
    type: 'study_hub',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=500&fit=crop',
    overallStatus: 'almost_full',
    totalSeats: 300,
    availableSeats: 45,
  },
  {
    id: 'loc-3',
    name: 'Cafeteria A',
    type: 'cafeteria',
    imageUrl: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&h=500&fit=crop',
    overallStatus: 'full',
    totalSeats: 250,
    availableSeats: 7,
  },
  {
    id: 'loc-4',
    name: 'Science Building Lounge',
    type: 'study_hub',
    imageUrl: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&h=500&fit=crop',
    overallStatus: 'available',
    totalSeats: 120,
    availableSeats: 88,
  },
  {
    id: 'loc-5',
    name: 'West Wing Reading Room',
    type: 'library',
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    imageUrl: require('../assets/photos/west_wing_reading_room.png') as number,
    overallStatus: 'almost_full',
    totalSeats: 80,
    availableSeats: 12,
  },
];

export const MOCK_ZONES: Zone[] = [
  // Central Library zones
  {
    id: 'zone-1',
    locationId: 'loc-1',
    name: 'Floor 1 (Quiet Zone)',
    totalSeats: 150,
    availableSeats: 135,
    status: 'available',
    lastUpdated: '5m ago',
  },
  {
    id: 'zone-2',
    locationId: 'loc-1',
    name: 'East Wing (Group Study)',
    totalSeats: 100,
    availableSeats: 20,
    status: 'almost_full',
    lastUpdated: '9m ago',
  },
  {
    id: 'zone-3',
    locationId: 'loc-1',
    name: 'Floor 2 (Research)',
    totalSeats: 100,
    availableSeats: 70,
    status: 'available',
    lastUpdated: '10m ago',
  },
  // North Campus Study Hall zones
  {
    id: 'zone-4',
    locationId: 'loc-2',
    name: 'Main Hall',
    totalSeats: 200,
    availableSeats: 30,
    status: 'almost_full',
    lastUpdated: '3m ago',
  },
  {
    id: 'zone-5',
    locationId: 'loc-2',
    name: 'Private Booths',
    totalSeats: 50,
    availableSeats: 8,
    status: 'almost_full',
    lastUpdated: '7m ago',
  },
  {
    id: 'zone-6',
    locationId: 'loc-2',
    name: 'Computer Lab',
    totalSeats: 50,
    availableSeats: 7,
    status: 'almost_full',
    lastUpdated: '2m ago',
  },
  // Cafeteria A zones
  {
    id: 'zone-7',
    locationId: 'loc-3',
    name: 'Ground Floor',
    totalSeats: 150,
    availableSeats: 5,
    status: 'full',
    lastUpdated: '1m ago',
  },
  {
    id: 'zone-8',
    locationId: 'loc-3',
    name: 'Mezzanine',
    totalSeats: 100,
    availableSeats: 2,
    status: 'full',
    lastUpdated: '4m ago',
  },
  // Science Building zones
  {
    id: 'zone-9',
    locationId: 'loc-4',
    name: 'Open Area',
    totalSeats: 80,
    availableSeats: 60,
    status: 'available',
    lastUpdated: '6m ago',
  },
  {
    id: 'zone-10',
    locationId: 'loc-4',
    name: 'Study Pods',
    totalSeats: 40,
    availableSeats: 28,
    status: 'available',
    lastUpdated: '8m ago',
  },
  // West Wing zones
  {
    id: 'zone-11',
    locationId: 'loc-5',
    name: 'Main Reading Area',
    totalSeats: 50,
    availableSeats: 8,
    status: 'almost_full',
    lastUpdated: '5m ago',
  },
  {
    id: 'zone-12',
    locationId: 'loc-5',
    name: 'Silent Section',
    totalSeats: 30,
    availableSeats: 4,
    status: 'almost_full',
    lastUpdated: '11m ago',
  },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    zoneId: 'zone-1',
    locationId: 'loc-1',
    message: 'Floor 1 (Quiet Zone) at Central Library is now Available',
    timestamp: '2m ago',
    isRead: false,
  },
  {
    id: 'notif-2',
    zoneId: 'zone-4',
    locationId: 'loc-2',
    message: 'Main Hall at North Campus Study Hall is Almost Full',
    timestamp: '15m ago',
    isRead: false,
  },
  {
    id: 'notif-3',
    zoneId: 'zone-7',
    locationId: 'loc-3',
    message: 'Ground Floor at Cafeteria A is now Full',
    timestamp: '32m ago',
    isRead: true,
  },
  {
    id: 'notif-4',
    zoneId: 'zone-3',
    locationId: 'loc-1',
    message: 'Floor 2 (Research) at Central Library has seats available',
    timestamp: '1h ago',
    isRead: true,
  },
  {
    id: 'notif-5',
    zoneId: 'zone-9',
    locationId: 'loc-4',
    message: 'Open Area at Science Building is now Available',
    timestamp: '2h ago',
    isRead: true,
  },
];

export const MOCK_STAFF_UPDATES: StaffUpdate[] = [
  {
    id: 'update-1',
    locationName: 'Central Library',
    zoneName: 'Floor 2 (Research)',
    status: 'available',
    timestamp: '5m ago',
  },
  {
    id: 'update-2',
    locationName: 'Central Library',
    zoneName: 'Floor 1',
    status: 'available',
    timestamp: '8m ago',
  },
];

export const STATUS_LABELS: Record<string, string> = {
  available: 'Available',
  almost_full: 'Almost Full',
  full: 'Full',
};
