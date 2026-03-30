import React from 'react';
import { View, Text, ScrollView, Switch, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@fastshot/auth';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { UpgradeBanner } from '@/components/upgrade-banner';
import { useProfile } from '@/hooks/use-profile';
import { useAppStore } from '@/store/useAppStore';

const PRO_FEATURES = [
  { label: 'Real-time live updates', icon: 'pulse' },
  { label: 'Seat reservation', icon: 'bookmark' },
  { label: 'Priority notifications', icon: 'flash' },
  { label: 'No ads', icon: 'eye-off' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { signOut } = useAuth();
  const { colors } = useTheme();
  const profile = useProfile();
  const preferences = useAppStore((s) => s.preferences);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);
  const toggleNotifications = useAppStore((s) => s.toggleNotifications);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: 40,
        paddingHorizontal: 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text
        style={{
          fontFamily: Fonts.bold,
          fontSize: 28,
          color: colors.text,
          marginBottom: 24,
          letterSpacing: -0.5,
        }}
      >
        Profile
      </Text>

      {/* User Card */}
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: 18,
          borderCurve: 'continuous',
          padding: 20,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          marginBottom: 20,
          boxShadow: colors.cardShadow,
        }}
      >
        <Image
          source={{ uri: profile.avatarUrl }}
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
          }}
          contentFit="cover"
          transition={200}
        />
        <View style={{ flex: 1, gap: 4 }}>
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 18,
              color: colors.text,
            }}
          >
            {profile.name}
          </Text>
          <Text
            selectable
            style={{
              fontFamily: Fonts.regular,
              fontSize: 12,
              color: colors.textTertiary,
              marginBottom: 4,
            }}
          >
            {profile.email}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View
              style={{
                backgroundColor: profile.isPro
                  ? colors.primaryFaint
                  : colors.surfaceSecondary,
                paddingHorizontal: 10,
                paddingVertical: 3,
                borderRadius: 100,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
              }}
            >
              {profile.isPro && (
                <Ionicons name="diamond" size={12} color={colors.primary} />
              )}
              <Text
                style={{
                  fontFamily: Fonts.semiBold,
                  fontSize: 12,
                  color: profile.isPro ? colors.primary : colors.textSecondary,
                }}
              >
                {profile.isPro ? 'Pro' : 'Free'}
              </Text>
            </View>
            <Text
              style={{
                fontFamily: Fonts.regular,
                fontSize: 12,
                color: colors.textTertiary,
              }}
            >
              {profile.role === 'staff' ? 'Staff' : 'Student'}
            </Text>
          </View>
        </View>
      </View>

      {/* Upgrade banner */}
      {!profile.isPro && (
        <View style={{ marginBottom: 20 }}>
          <UpgradeBanner />
        </View>
      )}

      {/* Pro Features list */}
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: 18,
          borderCurve: 'continuous',
          overflow: 'hidden',
          marginBottom: 20,
          boxShadow: colors.cardShadow,
        }}
      >
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 10,
          }}
        >
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 15,
              color: colors.text,
            }}
          >
            Pro Features
          </Text>
        </View>
        {PRO_FEATURES.map((feature, i) => (
          <View
            key={feature.label}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
              paddingVertical: 13,
              gap: 14,
              borderTopWidth: i > 0 ? 1 : 0,
              borderTopColor: colors.borderLight,
            }}
          >
            <Ionicons
              name={feature.icon as keyof typeof Ionicons.glyphMap}
              size={20}
              color={profile.isPro ? colors.available : colors.textTertiary}
            />
            <Text
              style={{
                fontFamily: Fonts.regular,
                fontSize: 14,
                color: colors.text,
                flex: 1,
              }}
            >
              {feature.label}
            </Text>
            <Ionicons
              name={profile.isPro ? 'checkmark-circle' : 'lock-closed'}
              size={18}
              color={profile.isPro ? colors.available : colors.textTertiary}
            />
          </View>
        ))}
      </View>

      {/* Settings */}
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: 18,
          borderCurve: 'continuous',
          overflow: 'hidden',
          marginBottom: 20,
          boxShadow: colors.cardShadow,
        }}
      >
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 10,
          }}
        >
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 15,
              color: colors.text,
            }}
          >
            Settings
          </Text>
        </View>

        {/* Dark mode */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 12,
            gap: 14,
          }}
        >
          <Ionicons
            name={preferences.darkMode ? 'moon' : 'moon-outline'}
            size={20}
            color={colors.textSecondary}
          />
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: colors.text,
              flex: 1,
            }}
          >
            Dark Mode
          </Text>
          <Switch
            value={preferences.darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ true: colors.primary, false: colors.borderLight }}
          />
        </View>

        {/* Notifications */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 12,
            gap: 14,
            borderTopWidth: 1,
            borderTopColor: colors.borderLight,
          }}
        >
          <Ionicons
            name="notifications-outline"
            size={20}
            color={colors.textSecondary}
          />
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: colors.text,
              flex: 1,
            }}
          >
            Push Notifications
          </Text>
          <Switch
            value={preferences.notificationsEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ true: colors.primary, false: colors.borderLight }}
          />
        </View>
      </View>

      {/* Sign Out Button */}
      <Pressable
        onPress={signOut}
        style={({ pressed }) => ({
          backgroundColor: colors.surface,
          borderRadius: 14,
          borderCurve: 'continuous',
          paddingVertical: 15,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          borderWidth: 1,
          borderColor: colors.full + '30',
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.full} />
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 15,
            color: colors.full,
          }}
        >
          Sign Out
        </Text>
      </Pressable>

      {/* App version */}
      <Text
        style={{
          fontFamily: Fonts.regular,
          fontSize: 12,
          color: colors.textTertiary,
          textAlign: 'center',
          marginTop: 24,
        }}
      >
        SeatSnap v1.0.0
      </Text>
    </ScrollView>
  );
}
