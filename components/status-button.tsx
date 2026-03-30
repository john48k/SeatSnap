import React from 'react';
import { Text, Pressable } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import type { SeatStatus } from '@/store/types';

interface StatusButtonProps {
  status: SeatStatus;
  onPress: () => void;
  disabled?: boolean;
}

const statusConfig: Record<
  SeatStatus,
  { label: string; bg: string; text: string }
> = {
  available: {
    label: 'Available',
    bg: Colors.available,
    text: '#FFFFFF',
  },
  almost_full: {
    label: 'Almost Full',
    bg: Colors.almostFull,
    text: '#FFFFFF',
  },
  full: {
    label: 'Full',
    bg: Colors.full,
    text: '#FFFFFF',
  },
};

export function StatusButton({ status, onPress, disabled }: StatusButtonProps) {
  const config = statusConfig[status];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        backgroundColor: config.bg,
        paddingVertical: 14,
        borderRadius: 12,
        borderCurve: 'continuous',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.85 : disabled ? 0.5 : 1,
      })}
    >
      <Text
        style={{
          fontFamily: Fonts.semiBold,
          fontSize: 16,
          color: config.text,
        }}
      >
        {config.label}
      </Text>
    </Pressable>
  );
}
