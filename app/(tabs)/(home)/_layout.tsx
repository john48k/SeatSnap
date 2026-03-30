import { Stack } from 'expo-router/stack';
import { useTheme } from '@/hooks/use-theme';

export default function HomeLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="location/[id]" />
    </Stack>
  );
}
