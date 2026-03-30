import React from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { UpgradeBanner } from '@/components/upgrade-banner';
import { useAppStore } from '@/store/useAppStore';

const statusIcon: Record<string, { icon: string; color: string }> = {
  Available: { icon: 'checkmark-circle', color: Colors.available },
  'Almost Full': { icon: 'warning', color: Colors.almostFull },
  Full: { icon: 'close-circle', color: Colors.full },
};

function getStatusFromMessage(message: string) {
  if (message.includes('Available') || message.includes('available'))
    return statusIcon['Available'];
  if (message.includes('Almost Full')) return statusIcon['Almost Full'];
  if (message.includes('Full')) return statusIcon['Full'];
  return statusIcon['Available'];
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const notifications = useAppStore((s) => s.notifications);
  const markNotificationRead = useAppStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useAppStore(
    (s) => s.markAllNotificationsRead
  );
  const user = useAppStore((s) => s.user);
  const preferences = useAppStore((s) => s.preferences);
  const toggleNotifications = useAppStore((s) => s.toggleNotifications);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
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
            color: Colors.text,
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
                color: Colors.primary,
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
          backgroundColor: Colors.surface,
          borderRadius: 14,
          borderCurve: 'continuous',
          padding: 16,
          marginBottom: 20,
          marginTop: 12,
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons
            name="notifications-outline"
            size={22}
            color={Colors.primary}
          />
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 15,
              color: Colors.text,
            }}
          >
            Enable Notifications
          </Text>
        </View>
        <Switch
          value={preferences.notificationsEnabled}
          onValueChange={toggleNotifications}
          trackColor={{ true: Colors.primary, false: Colors.borderLight }}
        />
      </View>

      {/* Priority notifications (Pro feature) */}
      {!user.isPro && (
        <View style={{ marginBottom: 20 }}>
          <View
            style={{
              backgroundColor: Colors.surface,
              borderRadius: 14,
              borderCurve: 'continuous',
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 14,
              borderWidth: 1,
              borderColor: Colors.border,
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
                backgroundColor: Colors.almostFullBg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="flash" size={20} color={Colors.almostFull} />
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
                    color: Colors.text,
                  }}
                >
                  Priority Notifications
                </Text>
                <Ionicons
                  name="lock-closed"
                  size={12}
                  color={Colors.textTertiary}
                />
              </View>
              <Text
                style={{
                  fontFamily: Fonts.regular,
                  fontSize: 12,
                  color: Colors.textSecondary,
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
            color={Colors.textTertiary}
          />
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 16,
              color: Colors.textSecondary,
            }}
          >
            No notifications yet
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: Colors.textTertiary,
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
                  backgroundColor: Colors.surface,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  padding: 16,
                  flexDirection: 'row',
                  gap: 14,
                  opacity: pressed ? 0.9 : 1,
                  boxShadow: notif.isRead
                    ? 'none'
                    : '0 1px 3px rgba(0,0,0,0.08)',
                  borderLeftWidth: notif.isRead ? 0 : 3,
                  borderLeftColor: notif.isRead
                    ? 'transparent'
                    : Colors.primary,
                })}
              >
                <Ionicons
                  name={iconInfo.icon as keyof typeof Ionicons.glyphMap}
                  size={24}
                  color={iconInfo.color}
                  style={{ marginTop: 1 }}
                />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text
                    style={{
                      fontFamily: notif.isRead ? Fonts.regular : Fonts.semiBold,
                      fontSize: 14,
                      color: Colors.text,
                      lineHeight: 20,
                    }}
                  >
                    {notif.message}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Fonts.regular,
                      fontSize: 12,
                      color: Colors.textTertiary,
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
                      backgroundColor: Colors.primary,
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
