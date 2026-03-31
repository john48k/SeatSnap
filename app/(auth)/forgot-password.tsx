import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@fastshot/auth';
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { resetPassword, isLoading, pendingPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleReset = async () => {
    if (!email.trim()) return;
    setError(null);
    try {
      await resetPassword(email.trim());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to send reset link'
      );
    }
  };

  if (pendingPasswordReset) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 32,
          gap: 16,
        }}
      >
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: colors.primaryFaint,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 8,
          }}
        >
          <Ionicons name="mail-outline" size={36} color={colors.primary} />
        </View>
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 22,
            color: colors.text,
            textAlign: 'center',
          }}
        >
          Check your email
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          {"We've sent password reset instructions to your email address."}
        </Text>
        <Link href="/(auth)/login" asChild>
          <Pressable
            style={({ pressed }) => ({
              backgroundColor: colors.primary,
              borderRadius: 14,
              borderCurve: 'continuous',
              paddingVertical: 14,
              paddingHorizontal: 32,
              marginTop: 12,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 15,
                color: '#FFFFFF',
              }}
            >
              Back to Sign In
            </Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={{
          paddingTop: insets.top + 32,
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: 24,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
      >
        <Link href="/(auth)/login" asChild>
          <Pressable
            style={({ pressed }) => ({
              width: 38,
              height: 38,
              borderRadius: 12,
              borderCurve: 'continuous',
              backgroundColor: colors.surfaceSecondary,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 32,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Ionicons name="chevron-back" size={20} color={colors.text} />
          </Pressable>
        </Link>

        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 28,
            color: colors.text,
            letterSpacing: -0.5,
            marginBottom: 6,
          }}
        >
          Reset Password
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: colors.textSecondary,
            marginBottom: 32,
            lineHeight: 22,
          }}
        >
          {"Enter the email address associated with your account and we'll send you a link to reset your password."}
        </Text>

        {error && (
          <View
            style={{
              backgroundColor: colors.fullBg,
              borderRadius: 12,
              borderCurve: 'continuous',
              padding: 14,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <Ionicons name="alert-circle" size={20} color={colors.full} />
            <Text
              selectable
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: colors.fullText,
                flex: 1,
              }}
            >
              {error}
            </Text>
          </View>
        )}

        <View style={{ gap: 6, marginBottom: 24 }}>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 13,
              color: colors.textSecondary,
            }}
          >
            Email
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.edu"
            placeholderTextColor={colors.textTertiary}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            style={{
              fontFamily: Fonts.regular,
              fontSize: 15,
              color: colors.text,
              backgroundColor: colors.surface,
              borderRadius: 12,
              borderCurve: 'continuous',
              borderWidth: 1,
              borderColor: colors.border,
              paddingHorizontal: 16,
              paddingVertical: 14,
            }}
          />
        </View>

        <Pressable
          onPress={handleReset}
          disabled={isLoading || !email.trim()}
          style={({ pressed }) => ({
            backgroundColor: colors.primary,
            borderRadius: 14,
            borderCurve: 'continuous',
            paddingVertical: 16,
            alignItems: 'center',
            justifyContent: 'center',
            opacity:
              pressed ? 0.85 : isLoading || !email.trim() ? 0.5 : 1,
          })}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 16,
                color: '#FFFFFF',
              }}
            >
              Send Reset Link
            </Text>
          )}
        </Pressable>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 4,
            marginTop: 'auto',
            paddingTop: 32,
          }}
        >
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            Remember your password?
          </Text>
          <Link href="/(auth)/login" asChild>
            <Pressable>
              <Text
                style={{
                  fontFamily: Fonts.semiBold,
                  fontSize: 14,
                  color: colors.primary,
                }}
              >
                Sign In
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
