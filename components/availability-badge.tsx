import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import type { SeatStatus } from '@/store/types';

interface AvailabilityBadgeProps {
  status: SeatStatus;
  percentage?: number;
  size?: 'small' | 'medium';
}

const statusConfig = {
  available: {
    label: 'Available',
    bg: Colors.availableBg,
    text: Colors.availableText,
    dot: Colors.available,
  },
  almost_full: {
    label: 'Almost Full',
    bg: Colors.almostFullBg,
    text: Colors.almostFullText,
    dot: Colors.almostFull,
  },
  full: {
    label: 'Full',
    bg: Colors.fullBg,
    text: Colors.fullText,
    dot: Colors.full,
  },
};

export function AvailabilityBadge({
  status,
  percentage,
  size = 'small',
}: AvailabilityBadgeProps) {
  const config = statusConfig[status];
  const isSmall = size === 'small';

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: config.bg,
        paddingHorizontal: isSmall ? 8 : 12,
        paddingVertical: isSmall ? 3 : 5,
        borderRadius: 100,
        gap: isSmall ? 4 : 6,
        alignSelf: 'flex-start',
      }}
    >
      <View
        style={{
          width: isSmall ? 6 : 8,
          height: isSmall ? 6 : 8,
          borderRadius: isSmall ? 3 : 4,
          backgroundColor: config.dot,
        }}
      />
      <Text
        style={{
          fontFamily: Fonts.semiBold,
          fontSize: isSmall ? 11 : 13,
          color: config.text,
          lineHeight: isSmall ? 14 : 18,
        }}
      >
        {config.label}
        {percentage !== undefined ? ` (${percentage}%)` : ''}
      </Text>
    </View>
  );
}
