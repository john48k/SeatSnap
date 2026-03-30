import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { AvailabilityBadge } from './availability-badge';
import type { Location } from '@/store/types';

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  const percentage = Math.round(
    (location.availableSeats / location.totalSeats) * 100
  );

  return (
    <Link href={`/location/${location.id}`} asChild>
      <Pressable
        style={({ pressed }) => ({
          flex: 1,
          backgroundColor: Colors.surface,
          borderRadius: 16,
          borderCurve: 'continuous',
          overflow: 'hidden',
          opacity: pressed ? 0.92 : 1,
          boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        })}
      >
        <Image
          source={{ uri: location.imageUrl }}
          style={{ width: '100%', height: 120 }}
          contentFit="cover"
          transition={300}
        />
        <View style={{ padding: 12, gap: 8 }}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 14,
              color: Colors.text,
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
              color: Colors.textSecondary,
              lineHeight: 16,
            }}
          >
            {location.availableSeats}/{location.totalSeats} seats
          </Text>

          <View
            style={{
              backgroundColor: Colors.primary,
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
                color: Colors.textInverse,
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
