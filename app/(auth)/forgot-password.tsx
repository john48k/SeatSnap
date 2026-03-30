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
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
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
          backgroundColor: Colors.background,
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
            backgroundColor: Colors.primaryFaint,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 8,
          }}
        >
          <Ionicons name="mail-outline" size={36} color={Colors.primary} />
        </View>
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 22,
            color: Colors.text,
            textAlign: 'center',
          }}
        >
          Check your email
        </Text>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: Colors.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          {"We've sent password reset instructions to your email address."}
        </Text>
        <Link href="/(auth)/login" asChild>
          <Pressable
            style={({ pressed }) => ({
              backgroundColor: Colors.primary,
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
                color: Colors.textInverse,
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
        style={{ flex: 1, backgroundColor: Colors.background }}
        contentContainerStyle={{
          paddingTop: insets.top + 32,
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: 24,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
      >
        {/* Back button */}
        <Link href="/(auth)/login" asChild>
          <Pressable
            style={({ pressed }) => ({
              width: 38,
              height: 38,
              borderRadius: 12,
              borderCurve: 'continuous',
              backgroundColor: Colors.surfaceSecondary,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 32,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Ionicons name="chevron-back" size={20} color={Colors.text} />
          </Pressable>
        </Link>

        {/* Header */}
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 28,
            color: Colors.text,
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
            color: Colors.textSecondary,
            marginBottom: 32,
            lineHeight: 22,
          }}
        >
          {"Enter the email address associated with your account and we'll send you a link to reset your password."}
        </Text>

        {/* Error */}
        {error && (
          <View
            style={{
              backgroundColor: Colors.fullBg,
              borderRadius: 12,
              borderCurve: 'continuous',
              padding: 14,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <Ionicons name="alert-circle" size={20} color={Colors.full} />
            <Text
              selectable
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.fullText,
                flex: 1,
              }}
            >
              {error}
            </Text>
          </View>
        )}

        {/* Email Input */}
        <View style={{ gap: 6, marginBottom: 24 }}>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 13,
              color: Colors.textSecondary,
            }}
          >
            Email
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.edu"
            placeholderTextColor={Colors.textTertiary}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            style={{
              fontFamily: Fonts.regular,
              fontSize: 15,
              color: Colors.text,
              backgroundColor: Colors.surface,
              borderRadius: 12,
              borderCurve: 'continuous',
              borderWidth: 1,
              borderColor: Colors.border,
              paddingHorizontal: 16,
              paddingVertical: 14,
            }}
          />
        </View>

        {/* Submit Button */}
        <Pressable
          onPress={handleReset}
          disabled={isLoading || !email.trim()}
          style={({ pressed }) => ({
            backgroundColor: Colors.primary,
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
            <ActivityIndicator color={Colors.textInverse} />
          ) : (
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 16,
                color: Colors.textInverse,
              }}
            >
              Send Reset Link
            </Text>
          )}
        </Pressable>

        {/* Back to login */}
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
              color: Colors.textSecondary,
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
                  color: Colors.primary,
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
