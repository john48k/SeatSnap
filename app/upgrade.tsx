import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { adapty } from 'react-native-adapty';
import type { AdaptyPaywallProduct } from 'react-native-adapty';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { useAppStore } from '@/store/useAppStore';

const FEATURES = [
  { label: 'Real-time live updates', pro: true, free: false },
  { label: 'Seat reservation', pro: true, free: false },
  { label: 'Priority notifications', pro: true, free: false },
  { label: 'No ads', pro: true, free: false },
  { label: 'Manual refresh only', pro: false, free: true },
  { label: 'Basic view only', pro: false, free: true },
];

export default function UpgradeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const setUserPro = useAppStore((s) => s.setUserPro);
  const isPro = useAppStore((s) => s.user.isPro);

  const [products, setProducts] = useState<AdaptyPaywallProduct[]>([]);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const placementId =
        process.env.EXPO_PUBLIC_ADAPTY_PLACEMENT_ID || 'default';
      const paywall = await adapty.getPaywall(placementId);
      const paywallProducts = await adapty.getPaywallProducts(paywall);
      setProducts(paywallProducts);
    } catch (err) {
      // In mock/web mode, this may fail — show fallback price
      console.warn('Failed to load products:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async () => {
    if (products.length > 0) {
      try {
        setIsPurchasing(true);
        setError(null);
        const result = await adapty.makePurchase(products[0]);
        switch (result.type) {
          case 'success':
            setUserPro(true);
            router.back();
            break;
          case 'user_cancelled':
            break;
          case 'pending':
            setError('Purchase is pending approval');
            break;
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Purchase failed. Try again.'
        );
      } finally {
        setIsPurchasing(false);
      }
    } else {
      // Fallback: simulate purchase in mock/dev mode
      setIsPurchasing(true);
      setTimeout(() => {
        setUserPro(true);
        setIsPurchasing(false);
        router.back();
      }, 1000);
    }
  };

  const handleRestore = async () => {
    try {
      const profile = await adapty.getProfile();
      const premium =
        profile?.accessLevels?.['premium']?.isActive ?? false;
      if (premium) {
        setUserPro(true);
        router.back();
      } else {
        setError('No previous purchase found');
        setTimeout(() => setError(null), 3000);
      }
    } catch {
      // Fallback for mock mode
      setError('Could not restore purchase');
      setTimeout(() => setError(null), 3000);
    }
  };

  const priceText =
    products.length > 0
      ? products[0].price?.localizedString || '$9.99'
      : '$9.99';

  if (isPro) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.dark,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 32,
          gap: 20,
        }}
      >
        <Ionicons name="checkmark-circle" size={64} color={Colors.available} />
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 22,
            color: Colors.darkText,
            textAlign: 'center',
          }}
        >
          {"You're a Pro!"}
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: Colors.darkTextSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          You have access to all premium features including real-time updates,
          seat reservations, and priority notifications.
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            backgroundColor: Colors.primary,
            paddingVertical: 14,
            paddingHorizontal: 32,
            borderRadius: 14,
            borderCurve: 'continuous',
            opacity: pressed ? 0.85 : 1,
          })}
        >
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 16,
              color: Colors.textInverse,
            }}
          >
            Done
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.dark }}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: 24,
          alignItems: 'center',
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Close button */}
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginBottom: 24,
          }}
        >
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: Colors.darkSurfaceLight,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Ionicons
              name="close"
              size={18}
              color={Colors.darkTextSecondary}
            />
          </Pressable>
        </View>

        {/* Shield icon */}
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            backgroundColor: Colors.primaryLight + '25',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <Ionicons name="shield-checkmark" size={44} color={Colors.primaryLight} />
        </View>

        {/* Title */}
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 26,
            color: Colors.darkText,
            textAlign: 'center',
            marginBottom: 8,
            letterSpacing: -0.5,
          }}
        >
          Unlock SeatSnap Pro
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: Colors.darkTextSecondary,
            textAlign: 'center',
            lineHeight: 22,
            maxWidth: 300,
            marginBottom: 32,
          }}
        >
          Get real-time updates, seat reservations, and priority notifications
        </Text>

        {/* Feature comparison */}
        <View
          style={{
            width: '100%',
            backgroundColor: Colors.darkSurface,
            borderRadius: 18,
            borderCurve: 'continuous',
            overflow: 'hidden',
            marginBottom: 32,
          }}
        >
          {/* Header row */}
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: 16,
              paddingVertical: 14,
              borderBottomWidth: 1,
              borderBottomColor: Colors.darkBorder,
            }}
          >
            <Text
              style={{
                flex: 1,
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.darkTextTertiary,
              }}
            />
            <Text
              style={{
                width: 60,
                fontFamily: Fonts.bold,
                fontSize: 13,
                color: Colors.primaryLight,
                textAlign: 'center',
              }}
            >
              Pro
            </Text>
            <Text
              style={{
                width: 60,
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.darkTextTertiary,
                textAlign: 'center',
              }}
            >
              Free
            </Text>
          </View>

          {/* Feature rows */}
          {FEATURES.map((feature, i) => (
            <View
              key={feature.label}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 13,
                borderTopWidth: i > 0 ? 1 : 0,
                borderTopColor: Colors.darkBorder + '50',
              }}
            >
              <Text
                style={{
                  flex: 1,
                  fontFamily: Fonts.regular,
                  fontSize: 14,
                  color: Colors.darkText,
                }}
              >
                {feature.label}
              </Text>
              <View
                style={{
                  width: 60,
                  alignItems: 'center',
                }}
              >
                <Ionicons
                  name={feature.pro ? 'checkmark-circle' : 'remove'}
                  size={20}
                  color={feature.pro ? Colors.available : Colors.darkTextTertiary}
                />
              </View>
              <View
                style={{
                  width: 60,
                  alignItems: 'center',
                }}
              >
                <Ionicons
                  name={feature.free ? 'checkmark-circle' : 'close-circle'}
                  size={20}
                  color={
                    feature.free ? Colors.available : Colors.full + '80'
                  }
                />
              </View>
            </View>
          ))}
        </View>

        {/* Error */}
        {error && (
          <Text
            selectable
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.full,
              textAlign: 'center',
              marginBottom: 16,
            }}
          >
            {error}
          </Text>
        )}

        {/* Purchase button */}
        <Pressable
          onPress={handlePurchase}
          disabled={isPurchasing || isLoading}
          style={({ pressed }) => ({
            width: '100%',
            backgroundColor: pressed ? Colors.goldDark : Colors.gold,
            borderRadius: 14,
            borderCurve: 'continuous',
            paddingVertical: 16,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isPurchasing || isLoading ? 0.7 : 1,
            marginBottom: 6,
          })}
        >
          {isPurchasing ? (
            <ActivityIndicator color={Colors.dark} />
          ) : (
            <Text
              style={{
                fontFamily: Fonts.bold,
                fontSize: 17,
                color: Colors.dark,
              }}
            >
              Unlock Pro for {priceText}
            </Text>
          )}
        </Pressable>

        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 11,
            color: Colors.darkTextTertiary,
            marginBottom: 20,
          }}
        >
          via Adapty
        </Text>

        {/* Restore purchase */}
        <Pressable
          onPress={handleRestore}
          style={({ pressed }) => ({
            paddingVertical: 8,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.darkTextSecondary,
            }}
          >
            Restore Purchase
          </Text>
        </Pressable>

        {/* Maybe later */}
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            paddingVertical: 12,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.darkTextTertiary,
            }}
          >
            Maybe Later
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
