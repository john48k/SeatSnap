import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { AvailabilityBadge } from '@/components/availability-badge';
import { ZoneItem } from '@/components/zone-item';
import { useAppStore } from '@/store/useAppStore';

export default function LocationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const locations = useAppStore((s) => s.locations);
  const zones = useAppStore((s) => s.zones);
  const user = useAppStore((s) => s.user);

  const location = locations.find((l) => l.id === id);
  const locationZones = zones.filter((z) => z.locationId === id);

  if (!location) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: Colors.background,
          gap: 12,
        }}
      >
        <Ionicons name="alert-circle-outline" size={48} color={Colors.textTertiary} />
        <Text
          style={{
            fontFamily: Fonts.medium,
            fontSize: 16,
            color: Colors.textSecondary,
          }}
        >
          Location not found
        </Text>
        <Pressable onPress={() => router.back()}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 14,
              color: Colors.primary,
            }}
          >
            Go Back
          </Text>
        </Pressable>
      </View>
    );
  }

  const percentage = Math.round(
    (location.availableSeats / location.totalSeats) * 100
  );

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Image */}
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: location.imageUrl }}
            style={{ width: '100%', height: 240 }}
            contentFit="cover"
            transition={300}
          />
          {/* Gradient overlay for readability */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 100,
              experimental_backgroundImage:
                'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)',
            } as any}
          />
          {/* Back button */}
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({
              position: 'absolute',
              top: insets.top + 8,
              left: 16,
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: pressed
                ? 'rgba(255,255,255,0.9)'
                : 'rgba(255,255,255,0.85)',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            })}
          >
            <Ionicons name="chevron-back" size={22} color={Colors.text} />
          </Pressable>
        </View>

        {/* Content */}
        <View
          style={{
            backgroundColor: Colors.surface,
            marginTop: -20,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            borderCurve: 'continuous',
            paddingHorizontal: 20,
            paddingTop: 24,
            minHeight: 400,
          }}
        >
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 24,
              color: Colors.text,
              marginBottom: 10,
              letterSpacing: -0.3,
            }}
          >
            {location.name}
          </Text>

          <AvailabilityBadge
            status={location.overallStatus}
            percentage={percentage}
            size="medium"
          />

          {/* Zones Section */}
          <View style={{ marginTop: 28 }}>
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 18,
                color: Colors.text,
                marginBottom: 4,
              }}
            >
              Zones
            </Text>

            {locationZones.length === 0 ? (
              <View
                style={{
                  paddingVertical: 32,
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Ionicons
                  name="layers-outline"
                  size={36}
                  color={Colors.textTertiary}
                />
                <Text
                  style={{
                    fontFamily: Fonts.regular,
                    fontSize: 14,
                    color: Colors.textSecondary,
                  }}
                >
                  No zones available
                </Text>
              </View>
            ) : (
              locationZones.map((zone, index) => (
                <ZoneItem
                  key={zone.id}
                  zone={zone}
                  isLast={index === locationZones.length - 1}
                />
              ))
            )}
          </View>

          {/* Reserve a Seat button */}
          <Link href="/upgrade" asChild>
            <Pressable
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: user.isPro ? Colors.primary : Colors.surfaceSecondary,
                borderRadius: 14,
                borderCurve: 'continuous',
                paddingVertical: 15,
                marginTop: 24,
                gap: 8,
                opacity: pressed ? 0.9 : 1,
              })}
            >
              {!user.isPro && (
                <Ionicons
                  name="lock-closed"
                  size={16}
                  color={Colors.textTertiary}
                />
              )}
              <Text
                style={{
                  fontFamily: Fonts.semiBold,
                  fontSize: 15,
                  color: user.isPro ? Colors.textInverse : Colors.textSecondary,
                }}
              >
                Reserve a Seat
              </Text>
              {!user.isPro && (
                <Ionicons name="diamond" size={14} color={Colors.primary} />
              )}
            </Pressable>
          </Link>

          {/* Staff Update link */}
          {(user.role === 'staff' || true) && (
            <Link href="/staff" asChild>
              <Pressable
                style={({ pressed }) => ({
                  alignItems: 'center',
                  paddingVertical: 14,
                  marginTop: 8,
                  opacity: pressed ? 0.6 : 1,
                })}
              >
                <Text
                  style={{
                    fontFamily: Fonts.medium,
                    fontSize: 14,
                    color: Colors.textTertiary,
                  }}
                >
                  Staff Update
                </Text>
                <Text
                  style={{
                    fontFamily: Fonts.regular,
                    fontSize: 11,
                    color: Colors.textTertiary,
                    marginTop: 2,
                  }}
                >
                  Visible to staff
                </Text>
              </Pressable>
            </Link>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
