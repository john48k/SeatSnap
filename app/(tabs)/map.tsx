import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/useAppStore';

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const locations = useAppStore((s) => s.locations);

  const statusDotColor = {
    available: colors.available,
    almost_full: colors.almostFull,
    full: colors.full,
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: 32,
        paddingHorizontal: 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text
        style={{
          fontFamily: Fonts.bold,
          fontSize: 28,
          color: colors.text,
          marginBottom: 8,
          letterSpacing: -0.5,
        }}
      >
        Campus Map
      </Text>
      <Text
        style={{
          fontFamily: Fonts.regular,
          fontSize: 14,
          color: colors.textSecondary,
          marginBottom: 28,
        }}
      >
        Overview of all campus locations
      </Text>

      {/* Stylized map placeholder */}
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: 20,
          borderCurve: 'continuous',
          padding: 24,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 280,
          boxShadow: colors.cardShadowSm,
          gap: 16,
          marginBottom: 24,
        }}
      >
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: colors.primaryFaint,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="map-outline" size={36} color={colors.primary} />
        </View>
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 17,
            color: colors.text,
          }}
        >
          Campus Map
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 14,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 20,
            maxWidth: 260,
          }}
        >
          Interactive campus map coming soon. View location statuses below.
        </Text>
      </View>

      {/* Legend */}
      <View
        style={{
          flexDirection: 'row',
          gap: 20,
          marginBottom: 20,
          justifyContent: 'center',
        }}
      >
        {[
          { label: 'Available', color: colors.available },
          { label: 'Almost Full', color: colors.almostFull },
          { label: 'Full', color: colors.full },
        ].map((item) => (
          <View
            key={item.label}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: item.color,
              }}
            />
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 12,
                color: colors.textSecondary,
              }}
            >
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      {/* Location list with status */}
      <View style={{ gap: 10 }}>
        {locations.map((location) => {
          const pct = Math.round(
            (location.availableSeats / location.totalSeats) * 100
          );
          return (
            <View
              key={location.id}
              style={{
                backgroundColor: colors.surface,
                borderRadius: 14,
                borderCurve: 'continuous',
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                boxShadow: colors.cardShadowSm,
              }}
            >
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: statusDotColor[location.overallStatus],
                }}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: Fonts.semiBold,
                    fontSize: 14,
                    color: colors.text,
                  }}
                  numberOfLines={1}
                >
                  {location.name}
                </Text>
                <Text
                  style={{
                    fontFamily: Fonts.regular,
                    fontSize: 12,
                    color: colors.textSecondary,
                    marginTop: 2,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {location.availableSeats}/{location.totalSeats} seats
                  available
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: Fonts.bold,
                  fontSize: 16,
                  color: statusDotColor[location.overallStatus],
                  fontVariant: ['tabular-nums'],
                }}
              >
                {pct}%
              </Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
