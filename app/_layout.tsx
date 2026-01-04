import { ThemeProvider as NavThemeProvider, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useContext } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { UserProvider } from '@/src/context/UserContext';
import { ThemeProvider, ThemeContext } from '@/src/context/ThemeContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutNav() {
  const { theme } = useContext(ThemeContext);

  return (
    <NavThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name="auth/login" options={{ presentation: 'modal', title: 'Login' }} />
        <Stack.Screen name="auth/register" options={{ presentation: 'modal', title: 'Register' }} />
        <Stack.Screen name="auth/security" options={{ presentation: 'modal', title: 'Security' }} />
        <Stack.Screen name="news/[id]" options={{ title: 'Article' }} />
      </Stack>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </NavThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <UserProvider>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </UserProvider>
  );
}
