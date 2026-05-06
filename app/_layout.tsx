import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect } from 'react';
import Toast from 'react-native-toast-message';

import { auth, db } from '@/src/config/firebase';
import { AppUser } from '@/src/features/auth/model/app-user.model';
import { useAuthStore } from '@/src/features/auth/store/auth.store';
import { useThemeStore } from '@/src/stores/theme.store';

async function getAppUser(uid: string): Promise<AppUser | null> {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    return null;
  }

  return userSnap.data() as AppUser;
}

export default function RootLayout() {
  const { theme } = useThemeStore();

  const {
    setFirebaseUser,
    setAppUser,
    setLoading,
    setInitialized,
    clearAuth,
  } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        setLoading(true);

        if (!firebaseUser) {
          clearAuth();
          return;
        }

        const appUser = await getAppUser(firebaseUser.uid);

        if (!appUser || !appUser.active) {
          clearAuth();
          return;
        }

        setFirebaseUser(firebaseUser);
        setAppUser(appUser);
      } catch (error) {
        console.log('ROOT AUTH ERROR:', error);
        clearAuth();
      } finally {
        setLoading(false);
        setInitialized(true);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />

      <Toast />
    </>
  );
}