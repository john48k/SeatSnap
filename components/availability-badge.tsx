import React from 'react';
import { View, Text } from 'react-native';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import type { SeatStatus } from '@/store/types';

interface AvailabilityBadgeProps {
  status: SeatStatus;
  percentage?: number;
  size?: 'small' | 'medium';
}

export function AvailabilityBadge({
  status,
  percentage,
  size = 'small',
}: AvailabilityBadgeProps) {
  const { colors } = useTheme();

  const statusConfig = {
    available: {
      label: 'Available',
      bg: colors.availableBg,
      text: colors.availableText,
      dot: colors.available,
    },
    almost_full: {
      label: 'Almost Full',
      bg: colors.almostFullBg,
      text: colors.almostFullText,
      dot: colors.almostFull,
    },
    full: {
      label: 'Full',
      bg: colors.fullBg,
      text: colors.fullText,
      dot: colors.full,
    },
  };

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
