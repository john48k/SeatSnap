import React from 'react';
import { View, Text } from 'react-native';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { AvailabilityBadge } from './availability-badge';
import type { Zone } from '@/store/types';

interface ZoneItemProps {
  zone: Zone;
  isLast?: boolean;
}

export function ZoneItem({ zone, isLast = false }: ZoneItemProps) {
  const { colors } = useTheme();
  const percentage = Math.round(
    (zone.availableSeats / zone.totalSeats) * 100
  );

  return (
    <View
      style={{
        paddingVertical: 14,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: colors.borderLight,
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
            color: colors.text,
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
            color: colors.textSecondary,
            fontVariant: ['tabular-nums'],
          }}
        >
          {zone.availableSeats}/{zone.totalSeats} seats
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 12,
            color: colors.textTertiary,
          }}
        >
          Last updated {zone.lastUpdated}
        </Text>
      </View>
    </View>
  );
}
