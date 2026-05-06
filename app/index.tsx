import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { useAuthStore } from '@/src/features/auth/store/auth.store';
import LoginScreen from '@/src/features/auth/view/LoginScreen';
import { useThemeStore } from '@/src/stores/theme.store';
import { darkTheme, lightTheme } from '@/src/theme/colors';

export default function Index() {
  const { theme } = useThemeStore();
  const { loading, initialized, firebaseUser, appUser } = useAuthStore();

  const colors = theme === 'dark' ? darkTheme : lightTheme;

  if (loading || !initialized) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (firebaseUser && appUser) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <LoginScreen />;
}