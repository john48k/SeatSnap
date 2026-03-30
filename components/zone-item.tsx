import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { AvailabilityBadge } from './availability-badge';
import type { Zone } from '@/store/types';

interface ZoneItemProps {
  zone: Zone;
  isLast?: boolean;
}

export function ZoneItem({ zone, isLast = false }: ZoneItemProps) {
  const percentage = Math.round(
    (zone.availableSeats / zone.totalSeats) * 100
  );

  return (
    <View
      style={{
        paddingVertical: 14,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: Colors.borderLight,
        gap: 8,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 15,
            color: Colors.text,
            flex: 1,
          }}
          numberOfLines={1}
        >
          {zone.name}
        </Text>
        <AvailabilityBadge status={zone.status} percentage={percentage} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 13,
            color: Colors.textSecondary,
            fontVariant: ['tabular-nums'],
          }}
        >
          {zone.availableSeats}/{zone.totalSeats} seats
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 12,
            color: Colors.textTertiary,
          }}
        >
          Last updated {zone.lastUpdated}
        </Text>
      </View>
    </View>
  );
}
