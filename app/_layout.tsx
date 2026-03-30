import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { FontMap } from '@/constants/Typography';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { adapty } from 'react-native-adapty';
import { AuthProvider } from '@fastshot/auth';
import { supabase } from '@/lib/supabase';
import { Colors } from '@/constants/Colors';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts(FontMap);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  useEffect(() => {
    const initAdapty = async () => {
      try {
        const apiKey =
          process.env.EXPO_PUBLIC_ADAPTY_API_KEY || 'public_live_placeholder';
        await adapty.activate(apiKey, {
          __ignoreActivationOnFastRefresh: __DEV__,
        });
      } catch (e) {
        console.warn('Adapty init:', e);
      }
    };
    initAdapty();
  }, []);

  if (!loaded && !error) {
    return null;
  }

  return (
    <AuthProvider
      supabaseClient={supabase}
      routes={{
        login: '/(auth)/login',
        afterLogin: '/(tabs)',
      }}
    >
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="auth/callback" />
        <Stack.Screen
          name="staff"
          options={{
            presentation: 'modal',
            headerShown: false,
            contentStyle: { backgroundColor: Colors.dark },
          }}
        />
        <Stack.Screen
          name="upgrade"
          options={{
            presentation: 'modal',
            headerShown: false,
            contentStyle: { backgroundColor: Colors.dark },
          }}
        />
      </Stack>
    </AuthProvider>
  );
}
