import React from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { UpgradeBanner } from '@/components/upgrade-banner';
import { useAppStore } from '@/store/useAppStore';

function getStatusFromMessage(message: string) {
  if (message.includes('Almost Full'))
    return { icon: 'warning' as const, color: '#F59E0B' };
  if (message.includes('Full'))
    return { icon: 'close-circle' as const, color: '#EF4444' };
  return { icon: 'checkmark-circle' as const, color: '#10B981' };
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const notifications = useAppStore((s) => s.notifications);
  const markNotificationRead = useAppStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useAppStore(
    (s) => s.markAllNotificationsRead
  );
  const isPro = useAppStore((s) => s.isPro);
  const preferences = useAppStore((s) => s.preferences);
  const toggleNotifications = useAppStore((s) => s.toggleNotifications);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: 32,
        paddingHorizontal: 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 28,
            color: colors.text,
            letterSpacing: -0.5,
          }}
        >
          Notifications
        </Text>
        {unreadCount > 0 && (
          <Pressable
            onPress={markAllNotificationsRead}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          >
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 14,
                color: colors.primary,
              }}
            >
              Mark all read
            </Text>
          </Pressable>
        )}
      </View>

      {/* Notification toggle */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: colors.surface,
          borderRadius: 14,
          borderCurve: 'continuous',
          padding: 16,
          marginBottom: 20,
          marginTop: 12,
          boxShadow: colors.cardShadowSm,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons
            name="notifications-outline"
            size={22}
            color={colors.primary}
          />
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 15,
              color: colors.text,
            }}
          >
            Enable Notifications
          </Text>
        </View>
        <Switch
          value={preferences.notificationsEnabled}
          onValueChange={toggleNotifications}
          trackColor={{ true: colors.primary, false: colors.borderLight }}
        />
      </View>

      {/* Priority notifications (Pro feature) */}
      {!isPro && (
        <View style={{ marginBottom: 20 }}>
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 14,
              borderCurve: 'continuous',
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 14,
              borderWidth: 1,
              borderColor: colors.border,
              opacity: 0.7,
              marginBottom: 12,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                borderCurve: 'continuous',
                backgroundColor: colors.almostFullBg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="flash" size={20} color={colors.almostFull} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Text
                  style={{
                    fontFamily: Fonts.semiBold,
                    fontSize: 14,
                    color: colors.text,
                  }}
                >
                  Priority Notifications
                </Text>
                <Ionicons
                  name="lock-closed"
                  size={12}
                  color={colors.textTertiary}
                />
              </View>
              <Text
                style={{
                  fontFamily: Fonts.regular,
                  fontSize: 12,
                  color: colors.textSecondary,
                }}
              >
                Get alerted first when seats open up
              </Text>
            </View>
          </View>
          <UpgradeBanner compact />
        </View>
      )}

      {/* Notification list */}
      {notifications.length === 0 ? (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 60,
            gap: 12,
          }}
        >
          <Ionicons
            name="notifications-off-outline"
            size={48}
            color={colors.textTertiary}
          />
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 16,
              color: colors.textSecondary,
            }}
          >
            No notifications yet
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: colors.textTertiary,
              textAlign: 'center',
            }}
          >
            {"You'll see updates about seat availability here"}
          </Text>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          {notifications.map((notif) => {
            const iconInfo = getStatusFromMessage(notif.message);
            return (
              <Pressable
                key={notif.id}
                onPress={() => markNotificationRead(notif.id)}
                style={({ pressed }) => ({
                  backgroundColor: colors.surface,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  padding: 16,
                  flexDirection: 'row',
                  gap: 14,
                  opacity: pressed ? 0.9 : 1,
                  boxShadow: notif.isRead
                    ? 'none'
                    : colors.cardShadowSm,
                  borderLeftWidth: notif.isRead ? 0 : 3,
                  borderLeftColor: notif.isRead
                    ? 'transparent'
                    : colors.primary,
                })}
              >
                <Ionicons
                  name={iconInfo.icon}
                  size={24}
                  color={iconInfo.color}
                  style={{ marginTop: 1 }}
                />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text
                    style={{
                      fontFamily: notif.isRead ? Fonts.regular : Fonts.semiBold,
                      fontSize: 14,
                      color: colors.text,
                      lineHeight: 20,
                    }}
                  >
                    {notif.message}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Fonts.regular,
                      fontSize: 12,
                      color: colors.textTertiary,
                    }}
                  >
                    {notif.timestamp}
                  </Text>
                </View>
                {!notif.isRead && (
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: colors.primary,
                      marginTop: 6,
                    }}
                  />
                )}
              </Pressable>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}
