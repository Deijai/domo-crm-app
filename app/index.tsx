import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { useAuthStore } from '@/src/features/auth/store/auth.store';
import LoginScreen from '@/src/features/auth/view/LoginScreen';
import { bootstrapCrmTenant } from '@/src/shared/service/crm-bootstrap.service';
import { useThemeStore } from '@/src/stores/theme.store';
import { darkTheme, lightTheme } from '@/src/theme/colors';

export default function Index() {
  const { theme } = useThemeStore();
  const { loading, initialized, firebaseUser, appUser } = useAuthStore();

  const [bootstrapping, setBootstrapping] = useState(false);
  const [bootstrapDone, setBootstrapDone] = useState(false);

  const colors = theme === 'dark' ? darkTheme : lightTheme;

  useEffect(() => {
    async function runBootstrap() {
      if (!firebaseUser || !appUser || bootstrapDone || bootstrapping) {
        return;
      }

      try {
        setBootstrapping(true);
        await bootstrapCrmTenant(appUser.tenantId);
        setBootstrapDone(true);
      } catch (error) {
        console.log('CRM BOOTSTRAP ERROR:', error);
      } finally {
        setBootstrapping(false);
      }
    }

    runBootstrap();
  }, [firebaseUser, appUser, bootstrapDone, bootstrapping]);

  if (loading || !initialized || bootstrapping) {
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

  if (firebaseUser && appUser && bootstrapDone) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <LoginScreen />;
}