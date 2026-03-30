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

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { signInWithEmail, signInWithGoogle, isLoading, error, clearError } =
    useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) return;
    clearError();
    await signInWithEmail(email.trim(), password);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={{
          paddingTop: insets.top + 48,
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: 24,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
      >
        {/* Logo */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              borderCurve: 'continuous',
              backgroundColor: colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <Ionicons name="school" size={28} color="#FFFFFF" />
          </View>
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 28,
              color: colors.text,
              letterSpacing: -0.5,
            }}
          >
            SeatSnap
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 15,
              color: colors.textSecondary,
              marginTop: 4,
            }}
          >
            Welcome back
          </Text>
        </View>

        {/* Error */}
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
              {error.message}
            </Text>
          </View>
        )}

        {/* Google sign in */}
        <Pressable
          onPress={signInWithGoogle}
          disabled={isLoading}
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            backgroundColor: colors.surface,
            borderRadius: 14,
            borderCurve: 'continuous',
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: 14,
            opacity: pressed ? 0.85 : isLoading ? 0.6 : 1,
            marginBottom: 20,
          })}
        >
          <Ionicons name="logo-google" size={20} color={colors.text} />
          <Text
            style={{
              fontFamily: Fonts.semiBold,
              fontSize: 15,
              color: colors.text,
            }}
          >
            Continue with Google
          </Text>
        </Pressable>

        {/* Divider */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            marginBottom: 20,
          }}
        >
          <View
            style={{ flex: 1, height: 1, backgroundColor: colors.border }}
          />
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: colors.textTertiary,
            }}
          >
            or
          </Text>
          <View
            style={{ flex: 1, height: 1, backgroundColor: colors.border }}
          />
        </View>

        {/* Email Input */}
        <View style={{ gap: 14, marginBottom: 24 }}>
          <View style={{ gap: 6 }}>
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

          <View style={{ gap: 6 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: colors.textSecondary,
              }}
            >
              Password
            </Text>
            <View style={{ position: 'relative' }}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={!showPassword}
                autoComplete="password"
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
                  paddingRight: 48,
                }}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 14,
                  top: 0,
                  bottom: 0,
                  justifyContent: 'center',
                }}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={colors.textTertiary}
                />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Forgot Password */}
        <Link href="/(auth)/forgot-password" asChild>
          <Pressable
            style={({ pressed }) => ({
              alignSelf: 'flex-end',
              marginBottom: 24,
              marginTop: -16,
              opacity: pressed ? 0.6 : 1,
            })}
          >
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: colors.primary,
              }}
            >
              Forgot Password?
            </Text>
          </Pressable>
        </Link>

        {/* Sign In Button */}
        <Pressable
          onPress={handleLogin}
          disabled={isLoading || !email.trim() || !password}
          style={({ pressed }) => ({
            backgroundColor: colors.primary,
            borderRadius: 14,
            borderCurve: 'continuous',
            paddingVertical: 16,
            alignItems: 'center',
            justifyContent: 'center',
            opacity:
              pressed ? 0.85 : isLoading || !email.trim() || !password ? 0.5 : 1,
            marginBottom: 20,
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
              Sign In
            </Text>
          )}
        </Pressable>

        {/* Sign Up Link */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 4,
            marginTop: 'auto',
            paddingTop: 24,
          }}
        >
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            {"Don't have an account?"}
          </Text>
          <Link href="/(auth)/signup" asChild>
            <Pressable>
              <Text
                style={{
                  fontFamily: Fonts.semiBold,
                  fontSize: 14,
                  color: colors.primary,
                }}
              >
                Sign Up
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
