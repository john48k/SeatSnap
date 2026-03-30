import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { useAppStore } from '@/store/useAppStore';

const statusDotColor = {
  available: Colors.available,
  almost_full: Colors.almostFull,
  full: Colors.full,
};

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const locations = useAppStore((s) => s.locations);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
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
          color: Colors.text,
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
          color: Colors.textSecondary,
          marginBottom: 28,
        }}
      >
        Overview of all campus locations
      </Text>

      {/* Stylized map placeholder */}
      <View
        style={{
          backgroundColor: Colors.surface,
          borderRadius: 20,
          borderCurve: 'continuous',
          padding: 24,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 280,
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: Colors.primaryFaint,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="map-outline" size={36} color={Colors.primary} />
        </View>
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 17,
            color: Colors.text,
          }}
        >
          Campus Map
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 14,
            color: Colors.textSecondary,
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
          { label: 'Available', color: Colors.available },
          { label: 'Almost Full', color: Colors.almostFull },
          { label: 'Full', color: Colors.full },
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
                color: Colors.textSecondary,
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
                backgroundColor: Colors.surface,
                borderRadius: 14,
                borderCurve: 'continuous',
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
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
                    color: Colors.text,
                  }}
                  numberOfLines={1}
                >
                  {location.name}
                </Text>
                <Text
                  style={{
                    fontFamily: Fonts.regular,
                    fontSize: 12,
                    color: Colors.textSecondary,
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
