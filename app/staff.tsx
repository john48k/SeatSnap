import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { StatusButton } from '@/components/status-button';
import { useProfile } from '@/hooks/use-profile';
import { useAppStore } from '@/store/useAppStore';
import type { SeatStatus } from '@/store/types';

export default function StaffScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const profile = useProfile();
  const { locations, zones, staffUpdates, updateZoneStatus } = useAppStore();

  const [selectedLocationId, setSelectedLocationId] = useState(
    locations[0]?.id || ''
  );
  const [selectedZoneId, setSelectedZoneId] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const locationZones = zones.filter(
    (z) => z.locationId === selectedLocationId
  );

  useEffect(() => {
    if (
      locationZones.length > 0 &&
      !locationZones.find((z) => z.id === selectedZoneId)
    ) {
      setSelectedZoneId(locationZones[0].id);
    }
  }, [selectedLocationId, locationZones, selectedZoneId]);

  const handleStatusUpdate = useCallback(
    (status: SeatStatus) => {
      if (!selectedLocationId || !selectedZoneId) return;
      updateZoneStatus(selectedLocationId, selectedZoneId, status);
      const zone = zones.find((z) => z.id === selectedZoneId);
      const statusLabel =
        status === 'available'
          ? 'Available'
          : status === 'almost_full'
            ? 'Almost Full'
            : 'Full';
      setToast(
        `Status updated to '${statusLabel}' for ${zone?.name || 'zone'}`
      );
      setTimeout(() => setToast(null), 3000);
    },
    [selectedLocationId, selectedZoneId, zones, updateZoneStatus]
  );

  // Role-based access: only staff can use this screen
  if (profile.role !== 'staff') {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.dark,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 32,
          gap: 16,
        }}
      >
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: Colors.darkSurfaceLight,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons
            name="shield-outline"
            size={36}
            color={Colors.darkTextSecondary}
          />
        </View>
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 20,
            color: Colors.darkText,
            textAlign: 'center',
          }}
        >
          Staff Only
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: Colors.darkTextSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          This panel is only accessible to authenticated staff members. Sign up with a staff account to access this feature.
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            backgroundColor: Colors.primary,
            paddingVertical: 14,
            paddingHorizontal: 32,
            borderRadius: 14,
            borderCurve: 'continuous',
            opacity: pressed ? 0.85 : 1,
            marginTop: 8,
          })}
        >
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 15,
              color: Colors.textInverse,
            }}
          >
            Go Back
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.dark }}>
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingTop: insets.top + 12,
          paddingBottom: 12,
        }}
      >
        <View style={{ gap: 2 }}>
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 20,
              color: Colors.darkText,
            }}
          >
            Staff Panel
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: Colors.darkTextTertiary,
            }}
          >
            Logged in as {profile.name}
          </Text>
        </View>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: Colors.darkSurfaceLight,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Ionicons name="close" size={18} color={Colors.darkTextSecondary} />
        </Pressable>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 32,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: 24, paddingTop: 8 }}>
          {/* Toast */}
          {toast && (
            <View
              style={{
                backgroundColor: Colors.available,
                borderRadius: 12,
                borderCurve: 'continuous',
                paddingVertical: 12,
                paddingHorizontal: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={Colors.textInverse}
              />
              <Text
                style={{
                  fontFamily: Fonts.medium,
                  fontSize: 14,
                  color: Colors.textInverse,
                  flex: 1,
                }}
              >
                {toast}
              </Text>
            </View>
          )}

          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 18,
              color: Colors.darkText,
            }}
          >
            Update Zone Status
          </Text>

          {/* Location selector */}
          <View style={{ gap: 8 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.darkTextSecondary,
              }}
            >
              Location
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {locations.map((loc) => (
                <Pressable
                  key={loc.id}
                  onPress={() => setSelectedLocationId(loc.id)}
                  style={{
                    backgroundColor:
                      selectedLocationId === loc.id
                        ? Colors.primary
                        : Colors.darkSurfaceLight,
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 10,
                    borderCurve: 'continuous',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: Fonts.medium,
                      fontSize: 14,
                      color:
                        selectedLocationId === loc.id
                          ? Colors.textInverse
                          : Colors.darkTextSecondary,
                    }}
                    numberOfLines={1}
                  >
                    {loc.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Zone selector */}
          <View style={{ gap: 8 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.darkTextSecondary,
              }}
            >
              Zone
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {locationZones.map((zone) => (
                <Pressable
                  key={zone.id}
                  onPress={() => setSelectedZoneId(zone.id)}
                  style={{
                    backgroundColor:
                      selectedZoneId === zone.id
                        ? Colors.primary
                        : Colors.darkSurfaceLight,
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 10,
                    borderCurve: 'continuous',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: Fonts.medium,
                      fontSize: 14,
                      color:
                        selectedZoneId === zone.id
                          ? Colors.textInverse
                          : Colors.darkTextSecondary,
                    }}
                    numberOfLines={1}
                  >
                    {zone.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Status buttons */}
          <View style={{ gap: 10 }}>
            <StatusButton
              status="available"
              onPress={() => handleStatusUpdate('available')}
            />
            <StatusButton
              status="almost_full"
              onPress={() => handleStatusUpdate('almost_full')}
            />
            <StatusButton
              status="full"
              onPress={() => handleStatusUpdate('full')}
            />
          </View>

          {/* Recent Updates */}
          <View style={{ gap: 12, marginTop: 8 }}>
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 16,
                color: Colors.darkText,
              }}
            >
              Recent Updates
            </Text>
            {staffUpdates.length === 0 ? (
              <Text
                style={{
                  fontFamily: Fonts.regular,
                  fontSize: 14,
                  color: Colors.darkTextTertiary,
                }}
              >
                No updates yet
              </Text>
            ) : (
              staffUpdates.slice(0, 5).map((update) => {
                const statusLabel =
                  update.status === 'available'
                    ? 'Available'
                    : update.status === 'almost_full'
                      ? 'Almost Full'
                      : 'Full';
                return (
                  <View
                    key={update.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      gap: 10,
                      paddingVertical: 6,
                    }}
                  >
                    <Ionicons
                      name="checkmark-circle"
                      size={18}
                      color={Colors.available}
                      style={{ marginTop: 1 }}
                    />
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text
                        style={{
                          fontFamily: Fonts.regular,
                          fontSize: 13,
                          color: Colors.darkTextSecondary,
                          lineHeight: 18,
                        }}
                      >
                        Status updated to &apos;{statusLabel}&apos; for{' '}
                        {update.zoneName}
                      </Text>
                      <Text
                        style={{
                          fontFamily: Fonts.regular,
                          fontSize: 11,
                          color: Colors.darkTextTertiary,
                        }}
                      >
                        {update.locationName} - {update.timestamp}
                      </Text>
                    </View>
                  </View>
                );
              })
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
