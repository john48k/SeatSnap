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
import { Fonts } from '@/constants/Typography';
import { useTheme } from '@/hooks/use-theme';
import { supabase } from '@/lib/supabase';
import type { UserRole } from '@/store/types';

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  const handleSignUp = async () => {
    if (!name.trim() || !email.trim() || !password) return;
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const { error: signUpError, data } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { name: name.trim(), role: selectedRole },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (!data.session) {
        setEmailSent(true);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Sign up failed. Try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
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
            backgroundColor: colors.availableBg,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 8,
          }}
        >
          <Ionicons name="mail-outline" size={36} color={colors.available} />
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
          selectable
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          {"We've sent a verification link to "}
          <Text style={{ fontFamily: Fonts.semiBold, color: colors.text }}>
            {email}
          </Text>
          . Tap the link to activate your account.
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

  const inputStyle = {
    fontFamily: Fonts.regular,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderCurve: 'continuous' as const,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
  };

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
        {/* Header */}
        <View style={{ marginBottom: 32 }}>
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
                marginBottom: 24,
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
            Create Account
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 15,
              color: colors.textSecondary,
            }}
          >
            Join SeatSnap to find campus seating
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
              {error}
            </Text>
          </View>
        )}

        {/* Form */}
        <View style={{ gap: 16, marginBottom: 24 }}>
          <View style={{ gap: 6 }}>
            <Text style={{ fontFamily: Fonts.medium, fontSize: 13, color: colors.textSecondary }}>
              Full Name
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Alex Johnson"
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="words"
              autoComplete="name"
              style={inputStyle}
            />
          </View>

          <View style={{ gap: 6 }}>
            <Text style={{ fontFamily: Fonts.medium, fontSize: 13, color: colors.textSecondary }}>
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
              style={inputStyle}
            />
          </View>

          <View style={{ gap: 6 }}>
            <Text style={{ fontFamily: Fonts.medium, fontSize: 13, color: colors.textSecondary }}>
              Password
            </Text>
            <View style={{ position: 'relative' }}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="At least 6 characters"
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={!showPassword}
                autoComplete="new-password"
                style={{ ...inputStyle, paddingRight: 48 }}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' }}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={colors.textTertiary}
                />
              </Pressable>
            </View>
          </View>

          {/* Role Selection */}
          <View style={{ gap: 8 }}>
            <Text style={{ fontFamily: Fonts.medium, fontSize: 13, color: colors.textSecondary }}>
              I am a...
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {([
                { value: 'student' as UserRole, label: 'Student', icon: 'school-outline' },
                { value: 'staff' as UserRole, label: 'Staff / Guard', icon: 'shield-outline' },
              ]).map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() => setSelectedRole(option.value)}
                  style={({ pressed }) => ({
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    backgroundColor:
                      selectedRole === option.value ? colors.primaryFaint : colors.surface,
                    borderRadius: 12,
                    borderCurve: 'continuous',
                    borderWidth: 2,
                    borderColor:
                      selectedRole === option.value ? colors.primary : colors.border,
                    paddingVertical: 14,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <Ionicons
                    name={option.icon as keyof typeof Ionicons.glyphMap}
                    size={20}
                    color={selectedRole === option.value ? colors.primary : colors.textSecondary}
                  />
                  <Text
                    style={{
                      fontFamily: Fonts.semiBold,
                      fontSize: 14,
                      color: selectedRole === option.value ? colors.primary : colors.textSecondary,
                    }}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* Create Account Button */}
        <Pressable
          onPress={handleSignUp}
          disabled={isLoading || !name.trim() || !email.trim() || !password}
          style={({ pressed }) => ({
            backgroundColor: colors.primary,
            borderRadius: 14,
            borderCurve: 'continuous',
            paddingVertical: 16,
            alignItems: 'center',
            justifyContent: 'center',
            opacity:
              pressed ? 0.85 : isLoading || !name.trim() || !email.trim() || !password ? 0.5 : 1,
            marginBottom: 20,
          })}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={{ fontFamily: Fonts.semiBold, fontSize: 16, color: '#FFFFFF' }}>
              Create Account
            </Text>
          )}
        </Pressable>

        {/* Login Link */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 4,
            marginTop: 'auto',
            paddingTop: 16,
          }}
        >
          <Text style={{ fontFamily: Fonts.regular, fontSize: 14, color: colors.textSecondary }}>
            Already have an account?
          </Text>
          <Link href="/(auth)/login" asChild>
            <Pressable>
              <Text style={{ fontFamily: Fonts.semiBold, fontSize: 14, color: colors.primary }}>
                Sign In
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
