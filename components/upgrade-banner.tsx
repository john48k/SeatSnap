import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';

interface UpgradeBannerProps {
  compact?: boolean;
}

export function UpgradeBanner({ compact = false }: UpgradeBannerProps) {
  return (
    <Link href="/upgrade" asChild>
      <Pressable
        style={({ pressed }) => ({
          backgroundColor: Colors.primaryFaint,
          borderRadius: 14,
          borderCurve: 'continuous',
          padding: compact ? 14 : 18,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          borderWidth: 1,
          borderColor: Colors.primaryLight + '30',
          opacity: pressed ? 0.9 : 1,
        })}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            borderCurve: 'continuous',
            backgroundColor: Colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="diamond" size={22} color={Colors.textInverse} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: compact ? 14 : 15,
              color: Colors.primary,
            }}
          >
            Upgrade to Pro
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: compact ? 12 : 13,
              color: Colors.textSecondary,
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
          color={Colors.textTertiary}
        />
      </Pressable>
    </Link>
  );
}
