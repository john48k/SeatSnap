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
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { supabase } from '@/lib/supabase';
import type { UserRole } from '@/store/types';

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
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
      // Call Supabase directly to include user_metadata
      const { error: signUpError, data } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            name: name.trim(),
            role: selectedRole,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      // Check if email confirmation is required
      if (data.session) {
        // Auto-confirmed — AuthProvider will handle redirect
      } else {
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
            backgroundColor: Colors.availableBg,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 8,
          }}
        >
          <Ionicons name="mail-outline" size={36} color={Colors.available} />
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
          selectable
          style={{
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: Colors.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          {"We've sent a verification link to "}
          <Text style={{ fontFamily: Fonts.semiBold, color: Colors.text }}>
            {email}
          </Text>
          . Tap the link to activate your account.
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
        {/* Header */}
        <View style={{ marginBottom: 32 }}>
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
                marginBottom: 24,
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <Ionicons
                name="chevron-back"
                size={20}
                color={Colors.text}
              />
            </Pressable>
          </Link>
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 28,
              color: Colors.text,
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
              color: Colors.textSecondary,
            }}
          >
            Join SeatSnap to find campus seating
          </Text>
        </View>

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

        {/* Form */}
        <View style={{ gap: 16, marginBottom: 24 }}>
          {/* Name */}
          <View style={{ gap: 6 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.textSecondary,
              }}
            >
              Full Name
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Alex Johnson"
              placeholderTextColor={Colors.textTertiary}
              autoCapitalize="words"
              autoComplete="name"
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

          {/* Email */}
          <View style={{ gap: 6 }}>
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

          {/* Password */}
          <View style={{ gap: 6 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.textSecondary,
              }}
            >
              Password
            </Text>
            <View style={{ position: 'relative' }}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="At least 6 characters"
                placeholderTextColor={Colors.textTertiary}
                secureTextEntry={!showPassword}
                autoComplete="new-password"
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
                  color={Colors.textTertiary}
                />
              </Pressable>
            </View>
          </View>

          {/* Role Selection */}
          <View style={{ gap: 8 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 13,
                color: Colors.textSecondary,
              }}
            >
              I am a...
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {[
                {
                  value: 'student' as UserRole,
                  label: 'Student',
                  icon: 'school-outline',
                },
                {
                  value: 'staff' as UserRole,
                  label: 'Staff / Guard',
                  icon: 'shield-outline',
                },
              ].map((option) => (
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
                      selectedRole === option.value
                        ? Colors.primaryFaint
                        : Colors.surface,
                    borderRadius: 12,
                    borderCurve: 'continuous',
                    borderWidth: 2,
                    borderColor:
                      selectedRole === option.value
                        ? Colors.primary
                        : Colors.border,
                    paddingVertical: 14,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <Ionicons
                    name={
                      option.icon as keyof typeof Ionicons.glyphMap
                    }
                    size={20}
                    color={
                      selectedRole === option.value
                        ? Colors.primary
                        : Colors.textSecondary
                    }
                  />
                  <Text
                    style={{
                      fontFamily: Fonts.semiBold,
                      fontSize: 14,
                      color:
                        selectedRole === option.value
                          ? Colors.primary
                          : Colors.textSecondary,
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
          disabled={
            isLoading || !name.trim() || !email.trim() || !password
          }
          style={({ pressed }) => ({
            backgroundColor: Colors.primary,
            borderRadius: 14,
            borderCurve: 'continuous',
            paddingVertical: 16,
            alignItems: 'center',
            justifyContent: 'center',
            opacity:
              pressed
                ? 0.85
                : isLoading || !name.trim() || !email.trim() || !password
                  ? 0.5
                  : 1,
            marginBottom: 20,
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
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: Colors.textSecondary,
            }}
          >
            Already have an account?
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
