import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

// Root Stack: the (tabs) group is one screen in the stack, and the category
// detail screen is pushed on top of it (so it covers the tab bar).
export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="category/[id]"
          options={{
            headerBackTitle: 'Home',
            headerTintColor: '#1E2A4A', // dark title/back button, even in phone dark mode
            contentStyle: { backgroundColor: '#F4F6FB' },
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
