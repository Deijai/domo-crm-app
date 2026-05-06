import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ThemeMode = 'dark' | 'light';

type ThemeStore = {
    theme: ThemeMode;
    toggleTheme: () => void;
};

export const useThemeStore = create<ThemeStore>()(
    persist(
        (set, get) => ({
            theme: 'dark',

            toggleTheme: () => {
                const currentTheme = get().theme;

                set({
                    theme: currentTheme === 'dark' ? 'light' : 'dark',
                });
            },
        }),
        {
            name: 'theme-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);