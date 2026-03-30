import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { AvailabilityBadge } from '@/components/availability-badge';
import { ZoneItem } from '@/components/zone-item';
import { useProfile } from '@/hooks/use-profile';
import { useAppStore } from '@/store/useAppStore';

export default function LocationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const locations = useAppStore((s) => s.locations);
  const zones = useAppStore((s) => s.zones);
  const profile = useProfile();

  const location = locations.find((l) => l.id === id);
  const locationZones = zones.filter((z) => z.locationId === id);

  if (!location) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
          gap: 12,
        }}
      >
        <Ionicons name="alert-circle-outline" size={48} color={colors.textTertiary} />
        <Text
          style={{
            fontFamily: Fonts.medium,
            fontSize: 16,
            color: colors.textSecondary,
          }}
        >
          Location not found
        </Text>
        <Pressable onPress={() => router.back()}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 14,
              color: colors.primary,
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
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Image */}
        <View style={{ position: 'relative' }}>
          <Image
            source={location.imageUrl}
            style={{ width: '100%', height: 240 }}
            contentFit="cover"
            transition={300}
          />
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
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </Pressable>
        </View>

        {/* Content */}
        <View
          style={{
            backgroundColor: colors.surface,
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
              color: colors.text,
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
                color: colors.text,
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
                  color={colors.textTertiary}
                />
                <Text
                  style={{
                    fontFamily: Fonts.regular,
                    fontSize: 14,
                    color: colors.textSecondary,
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
                backgroundColor: profile.isPro ? colors.primary : colors.surfaceSecondary,
                borderRadius: 14,
                borderCurve: 'continuous',
                paddingVertical: 15,
                marginTop: 24,
                gap: 8,
                opacity: pressed ? 0.9 : 1,
              })}
            >
              {!profile.isPro && (
                <Ionicons
                  name="lock-closed"
                  size={16}
                  color={colors.textTertiary}
                />
              )}
              <Text
                style={{
                  fontFamily: Fonts.semiBold,
                  fontSize: 15,
                  color: profile.isPro ? '#FFFFFF' : colors.textSecondary,
                }}
              >
                Reserve a Seat
              </Text>
              {!profile.isPro && (
                <Ionicons name="diamond" size={14} color={colors.primary} />
              )}
            </Pressable>
          </Link>

          {/* Staff Update link */}
          {profile.role === 'staff' && (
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
                    color: colors.textTertiary,
                  }}
                >
                  Staff Update
                </Text>
              </Pressable>
            </Link>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
