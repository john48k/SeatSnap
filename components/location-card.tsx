import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { AvailabilityBadge } from './availability-badge';
import type { Location } from '@/store/types';

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  const { colors } = useTheme();
  const percentage = Math.round(
    (location.availableSeats / location.totalSeats) * 100
  );

  return (
    <Link href={`/location/${location.id}`} asChild>
      <Pressable
        style={({ pressed }) => ({
          flex: 1,
          backgroundColor: colors.surface,
          borderRadius: 16,
          borderCurve: 'continuous',
          overflow: 'hidden',
          opacity: pressed ? 0.92 : 1,
          boxShadow: colors.cardShadow,
        })}
      >
        <Image
          source={location.imageUrl}
          style={{ width: '100%', height: 120 }}
          contentFit="cover"
          transition={300}
        />
        <View style={{ padding: 12, gap: 8 }}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 14,
              color: colors.text,
              lineHeight: 18,
            }}
            numberOfLines={1}
          >
            {location.name}
          </Text>

          <AvailabilityBadge status={location.overallStatus} percentage={percentage} />

          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 12,
              color: colors.textSecondary,
              lineHeight: 16,
            }}
          >
            {location.availableSeats}/{location.totalSeats} seats
          </Text>

          <View
            style={{
              backgroundColor: colors.primary,
              borderRadius: 10,
              borderCurve: 'continuous',
              paddingVertical: 9,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 2,
            }}
          >
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 13,
                color: '#FFFFFF',
              }}
            >
              View Zones
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
