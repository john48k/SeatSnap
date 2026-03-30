import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';

interface UpgradeBannerProps {
  compact?: boolean;
}

export function UpgradeBanner({ compact = false }: UpgradeBannerProps) {
  const { colors } = useTheme();

  return (
    <Link href="/upgrade" asChild>
      <Pressable
        style={({ pressed }) => ({
          backgroundColor: colors.primaryFaint,
          borderRadius: 14,
          borderCurve: 'continuous',
          padding: compact ? 14 : 18,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          borderWidth: 1,
          borderColor: colors.primaryLight + '30',
          opacity: pressed ? 0.9 : 1,
        })}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            borderCurve: 'continuous',
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="diamond" size={22} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: compact ? 14 : 15,
              color: colors.primary,
            }}
          >
            Upgrade to Pro
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: compact ? 12 : 13,
              color: colors.textSecondary,
              lineHeight: 18,
            }}
          >
            {compact
              ? 'Unlock all premium features'
              : 'Get real-time updates, seat reservations & more'}
          </Text>
        </View>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.textTertiary}
        />
      </Pressable>
    </Link>
  );
}
