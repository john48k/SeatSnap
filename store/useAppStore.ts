import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  Location,
  Zone,
  AppNotification,
  User,
  Preferences,
  SeatStatus,
  StaffUpdate,
} from './types';
import {
  MOCK_LOCATIONS,
  MOCK_ZONES,
  MOCK_NOTIFICATIONS,
  MOCK_STAFF_UPDATES,
} from '@/constants/MockData';

interface AppState {
  // Data
  locations: Location[];
  zones: Zone[];
  notifications: AppNotification[];
  staffUpdates: StaffUpdate[];
  user: User;
  preferences: Preferences;

  // Staff auth
  isStaffAuthenticated: boolean;

  // Watch list for notifications
  watchedZones: string[];

  // Actions
  setUserPro: (isPro: boolean) => void;
  setUserRole: (role: 'student' | 'staff') => void;
  toggleDarkMode: () => void;
  toggleNotifications: () => void;
  authenticateStaff: () => void;
  logoutStaff: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleWatchZone: (zoneId: string) => void;
  updateZoneStatus: (
    locationId: string,
    zoneId: string,
    status: SeatStatus
  ) => void;
}

export type AppStore = AppState;

// Helper to recalculate location status from its zones
function recalculateLocationStatus(
  location: Location,
  zones: Zone[]
): Location {
  const locationZones = zones.filter((z) => z.locationId === location.id);
  if (locationZones.length === 0) return location;

  const totalSeats = locationZones.reduce((sum, z) => sum + z.totalSeats, 0);
  const availableSeats = locationZones.reduce(
    (sum, z) => sum + z.availableSeats,
    0
  );
  const percentage = totalSeats > 0 ? availableSeats / totalSeats : 0;

  let overallStatus: SeatStatus = 'available';
  if (percentage <= 0.05) overallStatus = 'full';
  else if (percentage <= 0.25) overallStatus = 'almost_full';

  return { ...location, totalSeats, availableSeats, overallStatus };
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      locations: MOCK_LOCATIONS,
      zones: MOCK_ZONES,
      notifications: MOCK_NOTIFICATIONS,
      staffUpdates: MOCK_STAFF_UPDATES,
      user: {
        isPro: false,
        role: 'student',
        name: 'Alex Johnson',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
      },
      preferences: {
        darkMode: false,
        notificationsEnabled: true,
      },
      isStaffAuthenticated: false,
      watchedZones: [],

      setUserPro: (isPro) =>
        set((state) => ({ user: { ...state.user, isPro } })),

      setUserRole: (role) =>
        set((state) => ({ user: { ...state.user, role } })),

      toggleDarkMode: () =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            darkMode: !state.preferences.darkMode,
          },
        })),

      toggleNotifications: () =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            notificationsEnabled: !state.preferences.notificationsEnabled,
          },
        })),

      authenticateStaff: () => set({ isStaffAuthenticated: true }),

      logoutStaff: () => set({ isStaffAuthenticated: false }),

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({
            ...n,
            isRead: true,
          })),
        })),

      toggleWatchZone: (zoneId) =>
        set((state) => ({
          watchedZones: state.watchedZones.includes(zoneId)
            ? state.watchedZones.filter((id) => id !== zoneId)
            : [...state.watchedZones, zoneId],
        })),

      updateZoneStatus: (locationId, zoneId, status) => {
        const state = get();
        const zone = state.zones.find((z) => z.id === zoneId);
        const location = state.locations.find((l) => l.id === locationId);
        if (!zone || !location) return;

        // Calculate new available seats based on status
        let newAvailable = zone.availableSeats;
        if (status === 'available') {
          newAvailable = Math.round(zone.totalSeats * 0.8);
        } else if (status === 'almost_full') {
          newAvailable = Math.round(zone.totalSeats * 0.15);
        } else {
          newAvailable = Math.round(zone.totalSeats * 0.02);
        }

        const updatedZones = state.zones.map((z) =>
          z.id === zoneId
            ? {
                ...z,
                status,
                availableSeats: newAvailable,
                lastUpdated: 'Just now',
              }
            : z
        );

        // Recalculate location status
        const updatedLocations = state.locations.map((l) =>
          l.id === locationId
            ? recalculateLocationStatus(l, updatedZones)
            : l
        );

        // Add staff update log
        const newUpdate: StaffUpdate = {
          id: `update-${Date.now()}`,
          locationName: location.name,
          zoneName: zone.name,
          status,
          timestamp: 'Just now',
        };

        // Add notification
        const statusLabel =
          status === 'available'
            ? 'Available'
            : status === 'almost_full'
              ? 'Almost Full'
              : 'Full';
        const newNotification: AppNotification = {
          id: `notif-${Date.now()}`,
          zoneId,
          locationId,
          message: `${zone.name} at ${location.name} is now ${statusLabel}`,
          timestamp: 'Just now',
          isRead: false,
        };

        set({
          zones: updatedZones,
          locations: updatedLocations,
          staffUpdates: [newUpdate, ...state.staffUpdates],
          notifications: [newNotification, ...state.notifications],
        });
      },
    }),
    {
      name: 'seatsnap-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        preferences: state.preferences,
        user: state.user,
        watchedZones: state.watchedZones,
        isStaffAuthenticated: state.isStaffAuthenticated,
      }),
    }
  )
);
